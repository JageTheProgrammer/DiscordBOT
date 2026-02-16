import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('fibonacci')
    .setDescription('Generate Fibonacci sequence')
    .addIntegerOption(option =>
        option.setName('count')
            .setDescription('Number of terms (1-20)')
            .setMinValue(1)
            .setMaxValue(20)
            .setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const count = interaction.options.getInteger('count', true);
    
    const fib = [0, 1];
    for (let i = 2; i < count; i++) {
        fib[i] = fib[i-1] + fib[i-2];
    }
    
    await interaction.reply(`🔢 **Fibonacci (${count} terms):**\n${fib.slice(0, count).join(', ')}`);
}