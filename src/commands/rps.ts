import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('rps')
    .setDescription('Play Rock Paper Scissors')
    .addStringOption(option =>
        option.setName('choice')
            .setDescription('Your choice')
            .setRequired(true)
            .addChoices(
                { name: '🪨 Rock', value: 'rock' },
                { name: '📄 Paper', value: 'paper' },
                { name: '✂️ Scissors', value: 'scissors' }
            )
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const userChoice = interaction.options.getString('choice', true);
    const choices = ['rock', 'paper', 'scissors'];
    const botChoice = choices[Math.floor(Math.random() * 3)];
    
    const emojis: Record<string, string> = {
        rock: '🪨',
        paper: '📄',
        scissors: '✂️'
    };

    let result: string;
    if (userChoice === botChoice) {
        result = "It's a tie!";
    } else if (
        (userChoice === 'rock' && botChoice === 'scissors') ||
        (userChoice === 'paper' && botChoice === 'rock') ||
        (userChoice === 'scissors' && botChoice === 'paper')
    ) {
        result = 'You win! 🎉';
    } else {
        result = 'I win! 🤖';
    }

    await interaction.reply(
        `${emojis[userChoice]} You chose **${userChoice}**\n` +
        `${emojis[botChoice]} I chose **${botChoice}**\n\n` +
        `**${result}**`
    );
}