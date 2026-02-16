import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('random')
    .setDescription('Generate a random number')
    .addIntegerOption(option =>
        option
            .setName('min')
            .setDescription('Minimum value')
            .setRequired(false)
            .setMinValue(-1000000)
            .setMaxValue(1000000)
    )
    .addIntegerOption(option =>
        option
            .setName('max')
            .setDescription('Maximum value')
            .setRequired(false)
            .setMinValue(-1000000)
            .setMaxValue(1000000)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const min = interaction.options.getInteger('min') ?? 1;
    const max = interaction.options.getInteger('max') ?? 100;
    
    if (min >= max) {
        return interaction.reply({
            content: '❌ Minimum must be less than maximum.',
            ephemeral: true
        });
    }

    const random = Math.floor(Math.random() * (max - min + 1)) + min;

    await interaction.reply(`🎲 Random number between **${min}** and **${max}**: **${random}**`);
}