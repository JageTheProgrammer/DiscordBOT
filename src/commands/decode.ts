import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('decode')
    .setDescription('Decode base64 text')
    .addStringOption(option =>
        option.setName('text').setDescription('Base64 text to decode').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = interaction.options.getString('text', true);
    
    try {
        const decoded = Buffer.from(text, 'base64').toString('utf-8');
        await interaction.reply(`🔓 **Decoded:** \`${decoded}\``);
    } catch {
        await interaction.reply('❌ Invalid base64 text.');
    }
}