import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('ascii')
    .setDescription('Get ASCII value of a character')
    .addStringOption(option =>
        option.setName('character').setDescription('Single character').setRequired(true).setMaxLength(1)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const char = interaction.options.getString('character', true);
    const ascii = char.charCodeAt(0);

    await interaction.reply(`🔤 ASCII value of '${char}': **${ascii}**`);
}