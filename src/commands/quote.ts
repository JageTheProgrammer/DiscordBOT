import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('quote')
    .setDescription('Get a random inspirational quote');

export async function execute(interaction: CommandInteraction) {
    await interaction.deferReply();

    try {
        const response = await fetch('https://api.quotable.io/random');
        const data: any = await response.json();

        const embed = new EmbedBuilder()
            .setTitle('💭 Inspirational Quote')
            .setDescription(`"${data.content}"`)
            .setFooter({ text: `— ${data.author}` })
            .setColor(0x5865F2)
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Failed to fetch quote.');
    }
}