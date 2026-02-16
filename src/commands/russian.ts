import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('russian')
    .setDescription('Play Russian Roulette')
    .addIntegerOption(option =>
        option.setName('chambers')
            .setDescription('Number of chambers (2-6)')
            .setMinValue(2)
            .setMaxValue(6)
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const chambers = interaction.options.getInteger('chambers') || 6;
    const bullet = Math.floor(Math.random() * chambers) + 1;
    const shot = Math.floor(Math.random() * chambers) + 1;

    await interaction.reply(`🔫 **Russian Roulette**\nChambers: ${chambers}\nPulling the trigger...`);

    setTimeout(async () => {
        if (shot === bullet) {
            await interaction.followUp(`💥 **BANG!** You're dead! (Chamber ${shot})`);
        } else {
            await interaction.followUp(`😮‍💨 *Click* You survived! (Chamber ${shot})`);
        }
    }, 2000);
}