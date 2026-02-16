import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('uppercase')
    .setDescription('Convert text to uppercase')
    .addStringOption(option =>
        option.setName('text').setDescription('Text to convert').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = interaction.options.getString('text', true);

    await interaction.reply(`🔠 **Uppercase:** ${text.toUpperCase()}`);
}