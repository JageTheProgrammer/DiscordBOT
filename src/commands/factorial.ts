import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('factorial')
    .setDescription('Calculate factorial of a number')
    .addIntegerOption(option =>
        option.setName('number')
            .setDescription('Number (1-20)')
            .setMinValue(1)
            .setMaxValue(20)
            .setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const num = interaction.options.getInteger('number', true);
    
    let result = 1n;
    for (let i = 2; i <= num; i++) {
        result *= BigInt(i);
    }
    
    await interaction.reply(`🔢 **${num}! = ${result.toLocaleString()}**`);
}