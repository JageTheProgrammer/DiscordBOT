import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, ChannelType, MessageFlags, GuildChannel, TextChannel, VoiceChannel, CategoryChannel, NewsChannel, StageChannel, ForumChannel } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('channelinfo')
    .setDescription('Get information about a channel')
    .addChannelOption(option =>
        option.setName('channel').setDescription('The channel to get info about').setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ 
            content: '❌ This command can only be used in a server.', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const channel = interaction.options.getChannel('channel') || interaction.channel;
    if (!channel) return;

    // Check if it's a guild channel (has guild property)
    if (!('guild' in channel)) {
        return interaction.reply({ 
            content: '❌ This is not a server channel.', 
            flags: MessageFlags.Ephemeral 
        });
    }

    // Cast to GuildChannel to access guild-specific properties
    const guildChannel = channel as GuildChannel;
    
    const typeNames: Record<number, string> = {
        [ChannelType.GuildText]: 'Text Channel',
        [ChannelType.GuildVoice]: 'Voice Channel',
        [ChannelType.GuildCategory]: 'Category',
        [ChannelType.GuildAnnouncement]: 'Announcement Channel',
        [ChannelType.GuildForum]: 'Forum',
        [ChannelType.GuildStageVoice]: 'Stage Channel',
        [ChannelType.GuildDirectory]: 'Directory',
        [ChannelType.GuildMedia]: 'Media Channel'
    };

    // Get parent category name safely
    let parentName = 'None';
    try {
        if (guildChannel.parent) {
            parentName = guildChannel.parent.name;
        } else if (guildChannel.parentId) {
            const parent = interaction.guild.channels.cache.get(guildChannel.parentId);
            parentName = parent?.name || 'Unknown';
        }
    } catch {
        parentName = 'Unknown';
    }

    const embed = new EmbedBuilder()
        .setTitle(`📢 Channel Info: #${guildChannel.name}`)
        .setColor(0x5865F2)
        .addFields(
            { name: '🆔 ID', value: `\`${guildChannel.id}\``, inline: true },
            { name: '📋 Type', value: typeNames[guildChannel.type] || 'Unknown', inline: true },
            { name: '📅 Created', value: `<t:${Math.floor(guildChannel.createdTimestamp / 1000)}:R>`, inline: true },
            { name: '📍 Position', value: `${guildChannel.position}`, inline: true },
            { name: '📁 Category', value: parentName, inline: true }
        )
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    // Add NSFW status if applicable
    if ('nsfw' in guildChannel) {
        embed.addFields({ name: '🔞 NSFW', value: (guildChannel as any).nsfw ? 'Yes' : 'No', inline: true });
    }

    // Handle different channel types with proper casting
    switch (guildChannel.type) {
        case ChannelType.GuildText: {
            const textChannel = guildChannel as TextChannel;
            if (textChannel.topic) {
                embed.addFields({ 
                    name: '📝 Topic', 
                    value: textChannel.topic.length > 1000 ? textChannel.topic.substring(0, 997) + '...' : textChannel.topic, 
                    inline: false 
                });
            }
            if (textChannel.rateLimitPerUser) {
                embed.addFields({ 
                    name: '⏱️ Slowmode', 
                    value: `${textChannel.rateLimitPerUser} seconds`, 
                    inline: true 
                });
            }
            break;
        }

        case ChannelType.GuildAnnouncement: {
            const newsChannel = guildChannel as NewsChannel;
            if (newsChannel.topic) {
                embed.addFields({ 
                    name: '📝 Topic', 
                    value: newsChannel.topic.length > 1000 ? newsChannel.topic.substring(0, 997) + '...' : newsChannel.topic, 
                    inline: false 
                });
            }
            break;
        }

        case ChannelType.GuildVoice: {
            const voiceChannel = guildChannel as VoiceChannel;
            embed.addFields(
                { name: '🔊 Bitrate', value: `${voiceChannel.bitrate / 1000} kbps`, inline: true },
                { name: '👥 User Limit', value: `${voiceChannel.userLimit || 'No limit'}`, inline: true }
            );
            if (voiceChannel.rtcRegion) {
                embed.addFields({ name: '🌍 Region', value: voiceChannel.rtcRegion, inline: true });
            }
            break;
        }

        case ChannelType.GuildStageVoice: {
            const stageChannel = guildChannel as StageChannel;
            embed.addFields(
                { name: '🔊 Bitrate', value: `${stageChannel.bitrate / 1000} kbps`, inline: true },
                { name: '👥 User Limit', value: `${stageChannel.userLimit || 'No limit'}`, inline: true }
            );
            break;
        }

        case ChannelType.GuildForum: {
            const forumChannel = guildChannel as ForumChannel;
            embed.addFields(
                { name: '📋 Tags', value: `${forumChannel.availableTags?.length || 0} available`, inline: true },
                { name: '📝 Default Reaction', value: forumChannel.defaultReactionEmoji ? 'Yes' : 'No', inline: true }
            );
            if (forumChannel.defaultThreadRateLimitPerUser) {
                embed.addFields({ 
                    name: '⏱️ Default Slowmode', 
                    value: `${forumChannel.defaultThreadRateLimitPerUser} seconds`, 
                    inline: true 
                });
            }
            break;
        }

        case ChannelType.GuildCategory: {
            const categoryChannel = guildChannel as CategoryChannel;
            const childrenCount = categoryChannel.children?.cache?.size || 0;
            embed.addFields({ name: '📂 Channels', value: `${childrenCount} in category`, inline: true });
            break;
        }
    }

    await interaction.reply({ embeds: [embed] });
}