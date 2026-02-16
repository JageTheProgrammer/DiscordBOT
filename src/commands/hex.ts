import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('hex')
    .setDescription('Convert decimal to hexadecimal')
    .addIntegerOption(option =>
        option.setName('number').setDescription('Number to convert').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const num = interaction.options.getInteger('number', true);
    const hex = num.toString(16).toUpperCase();

    await interaction.reply(`🔢 **${num}** in hexadecimal: **0x${hex}**`);
}