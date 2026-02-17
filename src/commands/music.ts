import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags, GuildMember, TextChannel } from 'discord.js';
import { 
    createAudioPlayer, 
    createAudioResource, 
    joinVoiceChannel, 
    AudioPlayerStatus, 
    VoiceConnectionStatus,
    getVoiceConnection,
    AudioPlayer,
    NoSubscriberBehavior
} from '@discordjs/voice';
import ytdl from 'ytdl-core';
import yts from 'yt-search';
import { createWriteStream, existsSync, mkdirSync, unlinkSync } from 'fs';
import { join } from 'path';

// Music queue system
interface Song {
    title: string;
    url: string;
    duration: string;
    requestedBy: string;
    thumbnail: string;
}

interface Queue {
    textChannel: TextChannel;
    voiceChannel: any;
    connection: any;
    player: AudioPlayer;
    songs: Song[];
    playing: boolean;
    loop: boolean;
    volume: number;
}

const queues = new Map<string, Queue>();

// Create temp directory for downloads
const tempDir = join(process.cwd(), 'temp');
if (!existsSync(tempDir)) {
    mkdirSync(tempDir);
}

export const data = new SlashCommandBuilder()
    .setName('music')
    .setDescription('Music commands')
    .addSubcommand(sub =>
        sub.setName('play')
            .setDescription('Play a song')
            .addStringOption(opt => 
                opt.setName('query')
                    .setDescription('Song name or URL')
                    .setRequired(true)))
    .addSubcommand(sub =>
        sub.setName('skip')
            .setDescription('Skip current song'))
    .addSubcommand(sub =>
        sub.setName('stop')
            .setDescription('Stop music and clear queue'))
    .addSubcommand(sub =>
        sub.setName('pause')
            .setDescription('Pause current song'))
    .addSubcommand(sub =>
        sub.setName('resume')
            .setDescription('Resume paused song'))
    .addSubcommand(sub =>
        sub.setName('queue')
            .setDescription('Show current queue'))
    .addSubcommand(sub =>
        sub.setName('nowplaying')
            .setDescription('Show current song'))
    .addSubcommand(sub =>
        sub.setName('loop')
            .setDescription('Toggle loop'))
    .addSubcommand(sub =>
        sub.setName('volume')
            .setDescription('Set volume (1-100)')
            .addIntegerOption(opt =>
                opt.setName('level')
                    .setDescription('Volume level')
                    .setMinValue(1)
                    .setMaxValue(100)
                    .setRequired(true)))
    .addSubcommand(sub =>
        sub.setName('remove')
            .setDescription('Remove a song from queue')
            .addIntegerOption(opt =>
                opt.setName('position')
                    .setDescription('Queue position')
                    .setMinValue(1)
                    .setRequired(true)))
    .addSubcommand(sub =>
        sub.setName('shuffle')
            .setDescription('Shuffle the queue'))
    .addSubcommand(sub =>
        sub.setName('clear')
            .setDescription('Clear the queue'))
    .addSubcommand(sub =>
        sub.setName('move')
            .setDescription('Move a song to another position')
            .addIntegerOption(opt =>
                opt.setName('from')
                    .setDescription('Current position')
                    .setMinValue(1)
                    .setRequired(true))
            .addIntegerOption(opt =>
                opt.setName('to')
                    .setDescription('New position')
                    .setMinValue(1)
                    .setRequired(true)));

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    
    if (!interaction.guild) {
        return interaction.reply({ 
            content: '❌ This command can only be used in a server.', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const subcommand = interaction.options.getSubcommand();
    const member = interaction.member as GuildMember;
    const voiceChannel = member.voice.channel;
    const guildId = interaction.guildId!;

    // Voice channel check for music commands
    if (subcommand !== 'nowplaying' && subcommand !== 'queue') {
        if (!voiceChannel) {
            return interaction.reply({ 
                content: '❌ You need to be in a voice channel to use music commands!', 
                flags: MessageFlags.Ephemeral 
            });
        }

        const permissions = voiceChannel.permissionsFor(interaction.client.user!);
        if (!permissions?.has('Connect') || !permissions?.has('Speak')) {
            return interaction.reply({ 
                content: '❌ I need permissions to join and speak in your voice channel!', 
                flags: MessageFlags.Ephemeral 
            });
        }
    }

    switch (subcommand) {
        case 'play':
            await playSong(interaction, voiceChannel!);
            break;
        case 'skip':
            await skipSong(interaction, guildId);
            break;
        case 'stop':
            await stopMusic(interaction, guildId);
            break;
        case 'pause':
            await pauseMusic(interaction, guildId);
            break;
        case 'resume':
            await resumeMusic(interaction, guildId);
            break;
        case 'queue':
            await showQueue(interaction, guildId);
            break;
        case 'nowplaying':
            await nowPlaying(interaction, guildId);
            break;
        case 'loop':
            await toggleLoop(interaction, guildId);
            break;
        case 'volume':
            await setVolume(interaction, guildId);
            break;
        case 'remove':
            await removeSong(interaction, guildId);
            break;
        case 'shuffle':
            await shuffleQueue(interaction, guildId);
            break;
        case 'clear':
            await clearQueue(interaction, guildId);
            break;
        case 'move':
            await moveSong(interaction, guildId);
            break;
    }
}

async function playSong(interaction: CommandInteraction, voiceChannel: any) {
    if (!interaction.isChatInputCommand()) return;
    
    const query = interaction.options.getString('query', true);
    const guildId = interaction.guildId!;
    const textChannel = interaction.channel as TextChannel;

    await interaction.deferReply();

    try {
        // Search for the song
        let songInfo: any;
        let url = query;

        if (query.includes('youtube.com') || query.includes('youtu.be')) {
            // Get info from URL
            const info = await ytdl.getInfo(query);
            songInfo = {
                title: info.videoDetails.title,
                url: info.videoDetails.video_url,
                duration: formatDuration(parseInt(info.videoDetails.lengthSeconds)),
                thumbnail: info.videoDetails.thumbnails[0].url,
                requestedBy: interaction.user.tag
            };
        } else {
            // Search on YouTube
            const searchResult = await yts(query);
            if (!searchResult.videos.length) {
                return interaction.editReply('❌ No results found.');
            }
            const video = searchResult.videos[0];
            url = video.url;
            songInfo = {
                title: video.title,
                url: video.url,
                duration: video.duration.toString(),
                thumbnail: video.thumbnail,
                requestedBy: interaction.user.tag
            };
        }

        // Get or create queue
        let queue = queues.get(guildId);
        
        if (!queue) {
            // Create new connection
            const connection = joinVoiceChannel({
                channelId: voiceChannel.id,
                guildId: guildId,
                adapterCreator: interaction.guild!.voiceAdapterCreator,
            });

            const player = createAudioPlayer({
                behaviors: {
                    noSubscriber: NoSubscriberBehavior.Play,
                },
            });

            connection.subscribe(player);

            queue = {
                textChannel,
                voiceChannel,
                connection,
                player,
                songs: [],
                playing: false,
                loop: false,
                volume: 50,
            };

            queues.set(guildId, queue);

            // Handle connection state
            connection.on(VoiceConnectionStatus.Disconnected, () => {
                queues.delete(guildId);
            });

            // Handle player state
            player.on(AudioPlayerStatus.Idle, () => {
                if (queue) playNext(guildId);
            });

            player.on('error', error => {
                console.error('Player error:', error);
                if (queue) playNext(guildId);
            });
        }

        // Add song to queue
        queue.songs.push(songInfo);
        
        const embed = new EmbedBuilder()
            .setTitle('🎵 Added to Queue')
            .setDescription(`**${songInfo.title}**`)
            .addFields(
                { name: 'Duration', value: songInfo.duration, inline: true },
                { name: 'Position', value: queue.songs.length.toString(), inline: true },
                { name: 'Requested by', value: songInfo.requestedBy, inline: true }
            )
            .setThumbnail(songInfo.thumbnail)
            .setColor(0x5865F2)
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });

        // Start playing if not already
        if (!queue.playing) {
            playNext(guildId);
        }

    } catch (error) {
        console.error('Play error:', error);
        await interaction.editReply('❌ Failed to play the song. Please try again.');
    }
}

function playNext(guildId: string) {
    const queue = queues.get(guildId);
    if (!queue) return;

    if (queue.songs.length === 0) {
        queue.playing = false;
        queue.connection.destroy();
        queues.delete(guildId);
        queue.textChannel.send('🎵 Queue finished. Leaving voice channel.').catch(() => {});
        return;
    }

    const song = queue.songs[0];
    if (!song) return;

    queue.playing = true;

    // Download audio
    const audioStream = ytdl(song.url, {
        filter: 'audioonly',
        quality: 'lowestaudio',
        highWaterMark: 1 << 25,
    });

    const resource = createAudioResource(audioStream, {
        inlineVolume: true,
    });

    resource.volume?.setVolume(queue.volume / 100);
    queue.player.play(resource);

    // Send now playing message
    const embed = new EmbedBuilder()
        .setTitle('🎵 Now Playing')
        .setDescription(`**${song.title}**`)
        .addFields(
            { name: 'Duration', value: song.duration, inline: true },
            { name: 'Requested by', value: song.requestedBy, inline: true },
            { name: 'Queue', value: `${queue.songs.length - 1} songs remaining`, inline: true }
        )
        .setThumbnail(song.thumbnail)
        .setColor(0x00ff00)
        .setTimestamp();

    queue.textChannel.send({ embeds: [embed] }).catch(() => {});
}

function skipSong(interaction: CommandInteraction, guildId: string) {
    const queue = queues.get(guildId);
    
    if (!queue || !queue.playing) {
        return interaction.reply({ 
            content: '❌ No music is playing!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const currentSong = queue.songs[0];
    queue.player.stop();
    
    const embed = new EmbedBuilder()
        .setTitle('⏭️ Skipped')
        .setDescription(`Skipped **${currentSong.title}**`)
        .setColor(0x5865F2)
        .setTimestamp();

    interaction.reply({ embeds: [embed] });
}

function stopMusic(interaction: CommandInteraction, guildId: string) {
    const queue = queues.get(guildId);
    
    if (!queue) {
        return interaction.reply({ 
            content: '❌ No music is playing!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    queue.songs = [];
    queue.player.stop();
    queue.connection.destroy();
    queues.delete(guildId);

    interaction.reply('⏹️ Stopped music and cleared queue.');
}

function pauseMusic(interaction: CommandInteraction, guildId: string) {
    const queue = queues.get(guildId);
    
    if (!queue || !queue.playing) {
        return interaction.reply({ 
            content: '❌ No music is playing!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    queue.player.pause();
    queue.playing = false;
    interaction.reply('⏸️ Paused music.');
}

function resumeMusic(interaction: CommandInteraction, guildId: string) {
    const queue = queues.get(guildId);
    
    if (!queue || queue.playing) {
        return interaction.reply({ 
            content: '❌ Music is not paused!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    queue.player.unpause();
    queue.playing = true;
    interaction.reply('▶️ Resumed music.');
}

async function showQueue(interaction: CommandInteraction, guildId: string) {
    const queue = queues.get(guildId);
    
    if (!queue || queue.songs.length === 0) {
        return interaction.reply({ 
            content: '❌ Queue is empty!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const embed = new EmbedBuilder()
        .setTitle('📋 Music Queue')
        .setColor(0x5865F2)
        .setFooter({ text: `Total: ${queue.songs.length} songs • Loop: ${queue.loop ? '✅' : '❌'}` })
        .setTimestamp();

    let description = '';
    queue.songs.forEach((song, index) => {
        if (index < 10) { // Show first 10 songs
            description += `**${index + 1}.** ${song.title} (${song.duration}) - Requested by ${song.requestedBy}\n`;
        }
    });

    if (queue.songs.length > 10) {
        description += `\n...and ${queue.songs.length - 10} more songs.`;
    }

    embed.setDescription(description);
    await interaction.reply({ embeds: [embed] });
}

async function nowPlaying(interaction: CommandInteraction, guildId: string) {
    const queue = queues.get(guildId);
    
    if (!queue || queue.songs.length === 0 || !queue.playing) {
        return interaction.reply({ 
            content: '❌ No music is playing!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const currentSong = queue.songs[0];
    
    const embed = new EmbedBuilder()
        .setTitle('🎵 Now Playing')
        .setDescription(`**${currentSong.title}**`)
        .addFields(
            { name: 'Duration', value: currentSong.duration, inline: true },
            { name: 'Requested by', value: currentSong.requestedBy, inline: true },
            { name: 'Volume', value: `${queue.volume}%`, inline: true }
        )
        .setThumbnail(currentSong.thumbnail)
        .setColor(0x00ff00)
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
}

function toggleLoop(interaction: CommandInteraction, guildId: string) {
    const queue = queues.get(guildId);
    
    if (!queue || !queue.playing) {
        return interaction.reply({ 
            content: '❌ No music is playing!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    queue.loop = !queue.loop;
    interaction.reply(`🔁 Loop ${queue.loop ? 'enabled' : 'disabled'}.`);
}

function setVolume(interaction: CommandInteraction, guildId: string) {
    if (!interaction.isChatInputCommand()) return;
    
    const level = interaction.options.getInteger('level', true);
    const queue = queues.get(guildId);
    
    if (!queue || !queue.playing) {
        return interaction.reply({ 
            content: '❌ No music is playing!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    queue.volume = level;
    interaction.reply(`🔊 Volume set to **${level}%**.`);
}

function removeSong(interaction: CommandInteraction, guildId: string) {
    if (!interaction.isChatInputCommand()) return;
    
    const position = interaction.options.getInteger('position', true);
    const queue = queues.get(guildId);
    
    if (!queue || queue.songs.length === 0) {
        return interaction.reply({ 
            content: '❌ Queue is empty!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    if (position < 1 || position > queue.songs.length) {
        return interaction.reply({ 
            content: '❌ Invalid position!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const removed = queue.songs[position - 1];
    queue.songs.splice(position - 1, 1);
    
    interaction.reply(`✅ Removed **${removed.title}** from queue.`);
}

function shuffleQueue(interaction: CommandInteraction, guildId: string) {
    const queue = queues.get(guildId);
    
    if (!queue || queue.songs.length < 2) {
        return interaction.reply({ 
            content: '❌ Not enough songs to shuffle!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const currentSong = queue.songs.shift();
    for (let i = queue.songs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [queue.songs[i], queue.songs[j]] = [queue.songs[j], queue.songs[i]];
    }
    queue.songs.unshift(currentSong!);

    interaction.reply('🔀 Queue shuffled!');
}

function clearQueue(interaction: CommandInteraction, guildId: string) {
    const queue = queues.get(guildId);
    
    if (!queue || queue.songs.length < 2) {
        return interaction.reply({ 
            content: '❌ No songs in queue to clear!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const currentSong = queue.songs[0];
    queue.songs = [currentSong];
    
    interaction.reply('🗑️ Queue cleared!');
}

function moveSong(interaction: CommandInteraction, guildId: string) {
    if (!interaction.isChatInputCommand()) return;
    
    const from = interaction.options.getInteger('from', true);
    const to = interaction.options.getInteger('to', true);
    const queue = queues.get(guildId);
    
    if (!queue || queue.songs.length < 2) {
        return interaction.reply({ 
            content: '❌ Not enough songs to move!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    if (from < 1 || from > queue.songs.length || to < 1 || to > queue.songs.length) {
        return interaction.reply({ 
            content: '❌ Invalid positions!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const song = queue.songs[from - 1];
    queue.songs.splice(from - 1, 1);
    queue.songs.splice(to - 1, 0, song);
    
    interaction.reply(`✅ Moved **${song.title}** to position ${to}.`);
}

function formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
}