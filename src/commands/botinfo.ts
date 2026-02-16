import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, version } from 'discord.js';
import { BotClient } from '../index.js'; // You'll need to export the type

export const data = new SlashCommandBuilder()
    .setName('botinfo')
    .setDescription('Get information about the bot');

export async function execute(interaction: CommandInteraction) {
    const client = interaction.client;
    
    // Calculate uptime
    const uptime = client.uptime || 0;
    const days = Math.floor(uptime / 86400000);
    const hours = Math.floor(uptime / 3600000) % 24;
    const minutes = Math.floor(uptime / 60000) % 60;
    const seconds = Math.floor(uptime / 1000) % 60;
    
    const uptimeString = `${days}d ${hours}h ${minutes}m ${seconds}s`;

    // Get memory usage
    const memoryUsage = process.memoryUsage().heapUsed / 1024 / 1024;

    // Get command count - safely access commands
    let commandCount = 0;
    if (client && 'commands' in client) {
        const commands = (client as any).commands;
        commandCount = commands?.size || 0;
    }

    const embed = new EmbedBuilder()
        .setTitle('🤖 Bot Information')
        .setThumbnail(client.user?.displayAvatarURL() || '')
        .setColor(0x5865F2)
        .addFields(
            { name: '📛 Name', value: client.user?.tag || 'Unknown', inline: true },
            { name: '🆔 ID', value: `\`${client.user?.id}\``, inline: true },
            { name: '📅 Created', value: `<t:${Math.floor((client.user?.createdTimestamp || 0) / 1000)}:R>`, inline: true },
            { name: '📊 Servers', value: `${client.guilds.cache.size}`, inline: true },
            { name: '👥 Users', value: `${client.users.cache.size}`, inline: true },
            { name: '💬 Channels', value: `${client.channels.cache.size}`, inline: true },
            { name: '⏰ Uptime', value: uptimeString, inline: true },
            { name: '📦 Memory', value: `${memoryUsage.toFixed(2)} MB`, inline: true },
            { name: '📚 Discord.js', value: `v${version}`, inline: true },
            { name: '🟢 Node.js', value: process.version, inline: true },
            { name: '📋 Commands', value: `${commandCount}`, inline: true }
        )
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
}