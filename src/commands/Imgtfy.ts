import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('lmgtfy')
    .setDescription('Let me Google that for you')
    .addStringOption(option =>
        option.setName('query').setDescription('Search query').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const query = encodeURIComponent(interaction.options.getString('query', true));
    const url = `https://letmegooglethat.com/?q=${query}`;

    await interaction.reply(`🔍 **Let me Google that for you:**\n${url}`);
}