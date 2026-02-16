import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

const dailies = new Map<string, number>();

export const data = new SlashCommandBuilder()
    .setName('daily')
    .setDescription('Claim your daily reward');

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const userId = interaction.user.id;
    const lastDaily = dailies.get(userId) || 0;
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;

    if (now - lastDaily < oneDay) {
        const timeLeft = oneDay - (now - lastDaily);
        const hours = Math.floor(timeLeft / (60 * 60 * 1000));
        const minutes = Math.floor((timeLeft % (60 * 60 * 1000)) / (60 * 1000));
        
        return interaction.reply(`⏰ You already claimed your daily! Come back in **${hours}h ${minutes}m**.`);
    }

    dailies.set(userId, now);
    await interaction.reply('✅ You claimed your daily reward of **100 coins**!');
}