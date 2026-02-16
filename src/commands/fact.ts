import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('fact')
    .setDescription('Get a random fact');

export async function execute(interaction: CommandInteraction) {
    await interaction.deferReply();

    try {
        const response = await fetch('https://uselessfacts.jsph.pl/random.json?language=en');
        const data: any = await response.json();

        const embed = new EmbedBuilder()
            .setTitle('📝 Random Fact')
            .setDescription(data.text)
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Failed to fetch fact.');
    }
}