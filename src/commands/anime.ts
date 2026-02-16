import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('anime')
    .setDescription('Search for an anime')
    .addStringOption(option =>
        option.setName('title').setDescription('Anime title').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const title = interaction.options.getString('title', true);
    await interaction.deferReply();

    try {
        const response = await fetch(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(title)}&limit=1`);
        const data: any = await response.json();

        if (!data.data || data.data.length === 0) {
            return interaction.editReply('❌ No anime found.');
        }

        const anime = data.data[0];

        const embed = new EmbedBuilder()
            .setTitle(anime.title)
            .setURL(anime.url)
            .setDescription(anime.synopsis?.substring(0, 200) + '...' || 'No description')
            .setThumbnail(anime.images.jpg.image_url)
            .addFields(
                { name: '⭐ Score', value: anime.score?.toString() || 'N/A', inline: true },
                { name: '📺 Episodes', value: anime.episodes?.toString() || 'N/A', inline: true },
                { name: '📅 Year', value: anime.year?.toString() || 'N/A', inline: true },
                { name: '🎭 Status', value: anime.status || 'N/A', inline: true }
            )
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Failed to fetch anime.');
    }
}