import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('uptime')
    .setDescription('Check how long the bot has been running');

export async function execute(interaction: CommandInteraction) {
    const uptime = interaction.client.uptime || 0;
    const days = Math.floor(uptime / 86400000);
    const hours = Math.floor(uptime / 3600000) % 24;
    const minutes = Math.floor(uptime / 60000) % 60;
    const seconds = Math.floor(uptime / 1000) % 60;
    
    const uptimeString = `${days}d ${hours}h ${minutes}m ${seconds}s`;

    const embed = new EmbedBuilder()
        .setTitle('⏱️ Bot Uptime')
        .setDescription(`I've been running for: **${uptimeString}**`)
        .setColor(0x5865F2)
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
}