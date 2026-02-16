import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('why')
    .setDescription('Get a random "why" fact');

export async function execute(interaction: CommandInteraction) {
    await interaction.deferReply();

    try {
        const response = await fetch('https://nekos.life/api/v2/why');
        const data: any = await response.json();

        const embed = new EmbedBuilder()
            .setTitle('🤔 Why?')
            .setDescription(data.why)
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Failed to fetch why fact.');
    }
}