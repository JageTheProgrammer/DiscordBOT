import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('count')
    .setDescription('Count words in text')
    .addStringOption(option =>
        option.setName('text').setDescription('Text to count').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = interaction.options.getString('text', true);
    const words = text.split(/\s+/).filter(w => w.length > 0).length;
    const chars = text.length;

    await interaction.reply(`📊 **Statistics:**\nWords: ${words}\nCharacters: ${chars}`);
}