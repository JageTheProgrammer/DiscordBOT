import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('urban')
    .setDescription('Search Urban Dictionary')
    .addStringOption(option =>
        option.setName('term').setDescription('Term to search').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const term = interaction.options.getString('term', true);
    await interaction.deferReply();

    try {
        const response = await fetch(`https://api.urbandictionary.com/v0/define?term=${encodeURIComponent(term)}`);
        const data: any = await response.json();

        if (!data.list || data.list.length === 0) {
            return interaction.editReply('❌ No results found.');
        }

        const definition = data.list[0];
        
        const embed = new EmbedBuilder()
            .setTitle(`📚 ${definition.word}`)
            .setURL(definition.permalink)
            .setDescription(definition.definition.substring(0, 2000))
            .addFields(
                { name: '👍', value: definition.thumbs_up?.toString() || '0', inline: true },
                { name: '👎', value: definition.thumbs_down?.toString() || '0', inline: true },
                { name: '📅', value: new Date(definition.written_on).toLocaleDateString(), inline: true }
            )
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        if (definition.example) {
            embed.addFields({ name: '📝 Example', value: definition.example.substring(0, 1000) });
        }

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Failed to fetch definition.');
    }
}