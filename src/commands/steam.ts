import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('steam')
    .setDescription('Search for a Steam game')
    .addStringOption(option =>
        option.setName('game').setDescription('Game name').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const game = interaction.options.getString('game', true);
    await interaction.deferReply();

    try {
        const response = await fetch(`https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(game)}&l=english&cc=US`);
        const data: any = await response.json();

        if (!data.items || data.items.length === 0) {
            return interaction.editReply('❌ Game not found.');
        }

        const gameData = data.items[0];

        const embed = new EmbedBuilder()
            .setTitle(gameData.name)
            .setURL(`https://store.steampowered.com/app/${gameData.id}`)
            .setThumbnail(gameData.tiny_image)
            .addFields(
                { name: '💰 Price', value: gameData.price ? `$${gameData.price.final / 100}` : 'Free', inline: true },
                { name: '📅 Release', value: new Date(gameData.release_date * 1000).toLocaleDateString(), inline: true }
            )
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Failed to fetch Steam data.');
    }
}