import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('choose')
    .setDescription('Let me choose between options')
    .addStringOption(option =>
        option.setName('options')
            .setDescription('Options separated by commas (e.g., pizza, pasta, salad)')
            .setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const options = interaction.options.getString('options', true)
        .split(',')
        .map(opt => opt.trim())
        .filter(opt => opt.length > 0);

    if (options.length < 2) {
        return interaction.reply('❌ Please provide at least 2 options separated by commas!');
    }

    const choice = options[Math.floor(Math.random() * options.length)];

    await interaction.reply(`🤔 I choose... **${choice}**!`);
}