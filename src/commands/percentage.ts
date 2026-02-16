import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('percentage')
    .setDescription('Calculate percentage')
    .addNumberOption(option =>
        option.setName('value').setDescription('Value').setRequired(true)
    )
    .addNumberOption(option =>
        option.setName('total').setDescription('Total').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const value = interaction.options.getNumber('value', true);
    const total = interaction.options.getNumber('total', true);
    
    const percentage = (value / total) * 100;
    
    await interaction.reply(`📊 **${value}** is **${percentage.toFixed(2)}%** of **${total}**`);
}