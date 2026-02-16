import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('length')
    .setDescription('Get text length')
    .addStringOption(option =>
        option.setName('text').setDescription('Text to measure').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = interaction.options.getString('text', true);

    await interaction.reply(`📏 **Length:** ${text.length} characters`);
}