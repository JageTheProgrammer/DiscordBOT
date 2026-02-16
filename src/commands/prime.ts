import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('prime')
    .setDescription('Check if a number is prime')
    .addIntegerOption(option =>
        option.setName('number').setDescription('Number to check').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const num = interaction.options.getInteger('number', true);
    
    if (num <= 1) {
        return interaction.reply(`❌ ${num} is not prime.`);
    }
    
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return interaction.reply(`❌ ${num} is not prime.`);
        }
    }
    
    await interaction.reply(`✅ ${num} is prime!`);
}