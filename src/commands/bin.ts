import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('bin')
    .setDescription('Convert decimal to binary')
    .addIntegerOption(option =>
        option.setName('number').setDescription('Number to convert').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const num = interaction.options.getInteger('number', true);
    const bin = num.toString(2);

    await interaction.reply(`🔢 **${num}** in binary: **${bin}**`);
}