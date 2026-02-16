import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('reverse')
    .setDescription('Reverse text')
    .addStringOption(option =>
        option.setName('text').setDescription('Text to reverse').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = interaction.options.getString('text', true);
    const reversed = text.split('').reverse().join('');

    await interaction.reply(`🔁 **Reversed:** ${reversed}`);
}