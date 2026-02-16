import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('stock')
    .setDescription('Get stock price (demo)')
    .addStringOption(option =>
        option.setName('symbol').setDescription('Stock symbol (e.g., AAPL)').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const symbol = interaction.options.getString('symbol', true);
    
    // Note: You need a real API key for production
    const embed = new EmbedBuilder()
        .setTitle(`📈 ${symbol.toUpperCase()}`)
        .setDescription('Demo: Get real stock data with Alpha Vantage API')
        .setColor(0x5865F2)
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
}