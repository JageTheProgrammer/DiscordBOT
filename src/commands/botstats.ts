import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, version } from 'discord.js';
import os from 'os';

export const data = new SlashCommandBuilder()
    .setName('botstats')
    .setDescription('Detailed bot statistics');

export async function execute(interaction: CommandInteraction) {
    const client = interaction.client;
    
    const totalGuilds = client.guilds.cache.size;
    const totalUsers = client.guilds.cache.reduce((acc, guild) => acc + guild.memberCount, 0);
    const totalChannels = client.guilds.cache.reduce((acc, guild) => acc + guild.channels.cache.size, 0);
    
    const uptime = process.uptime();
    const days = Math.floor(uptime / 86400);
    const hours = Math.floor(uptime / 3600) % 24;
    const minutes = Math.floor(uptime / 60) % 60;
    const seconds = Math.floor(uptime % 60);
    
    const embed = new EmbedBuilder()
        .setTitle('📊 Bot Statistics')
        .setColor(0x5865F2)
        .addFields(
            { name: '📊 Servers', value: totalGuilds.toString(), inline: true },
            { name: '👥 Users', value: totalUsers.toLocaleString(), inline: true },
            { name: '💬 Channels', value: totalChannels.toLocaleString(), inline: true },
            { name: '⏰ Uptime', value: `${days}d ${hours}h ${minutes}m ${seconds}s`, inline: true },
            { name: '📦 Memory', value: `${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB`, inline: true },
            { name: '💻 CPU', value: `${os.cpus()[0].model}`, inline: false },
            { name: '📚 Discord.js', value: `v${version}`, inline: true },
            { name: '🟢 Node.js', value: process.version, inline: true },
            { name: '🖥️ Platform', value: `${os.platform()} (${os.arch()})`, inline: true }
        )
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
}