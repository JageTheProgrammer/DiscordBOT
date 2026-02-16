import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('dogfact')
    .setDescription('Get a random dog fact');

export async function execute(interaction: CommandInteraction) {
    await interaction.deferReply();

    try {
        const response = await fetch('https://dogapi.dog/api/v2/facts');
        const data: any = await response.json();

        const embed = new EmbedBuilder()
            .setTitle('🐕 Dog Fact')
            .setDescription(data.data[0].attributes.body)
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Failed to fetch dog fact.');
    }
}