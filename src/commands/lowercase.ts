import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('lowercase')
    .setDescription('Convert text to lowercase')
    .addStringOption(option =>
        option.setName('text').setDescription('Text to convert').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = interaction.options.getString('text', true);

    await interaction.reply(`🔡 **Lowercase:** ${text.toLowerCase()}`);
}