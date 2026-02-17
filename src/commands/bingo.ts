import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('bingo')
    .setDescription('Generate a bingo card');

export async function execute(interaction: CommandInteraction) {
    const numbers: number[] = [];
    const card: number[][] = [];

    // Generate random numbers for each column
    for (let col = 0; col < 5; col++) {
        const colNumbers: number[] = [];
        const min = col * 15 + 1;
        const max = min + 14;
        
        while (colNumbers.length < 5) {
            const num = Math.floor(Math.random() * (max - min + 1)) + min;
            if (!colNumbers.includes(num)) {
                colNumbers.push(num);
            }
        }
        
        colNumbers.sort((a, b) => a - b);
        card.push(colNumbers);
    }

    // Middle is free space
    card[2][2] = 0;

    const emojis = ['🟦', '🟥', '🟩', '🟨', '🟪'];
    let display = '**BINGO CARD**\n\n';
    
    // Header
    display += 'B    I    N    G    O\n\n';
    
    // Card
    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
            const num = card[col][row];
            if (num === 0) {
                display += '⭐   ';
            } else {
                display += num.toString().padEnd(3, ' ') + '  ';
            }
        }
        display += '\n\n';
    }

    await interaction.reply(display);
}