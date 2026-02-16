import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('howgay')
    .setDescription('Check how gay someone is')
    .addUserOption(option =>
        option.setName('target').setDescription('User to check').setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const target = interaction.options.getUser('target') || interaction.user;
    const percentage = Math.floor(Math.random() * 101);
    
    const progress = '🌈'.repeat(Math.floor(percentage / 10)) + '⬜'.repeat(10 - Math.floor(percentage / 10));
    
    await interaction.reply(`🏳️‍🌈 **${target.username} is ${percentage}% gay**\n${progress}`);
}