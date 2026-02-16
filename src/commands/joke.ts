import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('joke')
    .setDescription('Get a random joke');

export async function execute(interaction: CommandInteraction) {
    await interaction.deferReply();

    try {
        const response = await fetch('https://v2.jokeapi.dev/joke/Any?type=twopart');
        const data: any = await response.json();

        const embed = new EmbedBuilder()
            .setTitle('😂 Random Joke')
            .setDescription(`**${data.setup}**\n\n${data.delivery}`)
            .setColor(0x5865F2)
            .setFooter({ text: `Category: ${data.category}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Failed to fetch joke.');
    }
}