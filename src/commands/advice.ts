import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('advice')
    .setDescription('Get a random piece of advice');

export async function execute(interaction: CommandInteraction) {
    await interaction.deferReply();

    try {
        const response = await fetch('https://api.adviceslip.com/advice');
        const data: any = await response.json();

        const embed = new EmbedBuilder()
            .setTitle('💡 Advice')
            .setDescription(data.slip.advice)
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Failed to fetch advice.');
    }
}