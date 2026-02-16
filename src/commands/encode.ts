import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('encode')
    .setDescription('Encode text to base64')
    .addStringOption(option =>
        option.setName('text').setDescription('Text to encode').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = interaction.options.getString('text', true);
    const encoded = Buffer.from(text).toString('base64');

    await interaction.reply(`🔐 **Encoded:** \`${encoded}\``);
}