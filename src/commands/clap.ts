import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('clap')
    .setDescription('Add 👏 claps 👏 between 👏 words')
    .addStringOption(option =>
        option.setName('text').setDescription('Text to clapify').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = interaction.options.getString('text', true);
    const clapped = text.split(' ').join(' 👏 ');

    await interaction.reply(`👏 ${clapped} 👏`);
}