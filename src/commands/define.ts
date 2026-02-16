import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('define')
    .setDescription('Define a word')
    .addStringOption(option =>
        option.setName('word').setDescription('Word to define').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const word = interaction.options.getString('word', true);
    await interaction.deferReply();

    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
        if (!response.ok) throw new Error();
        
        const data: any = await response.json();
        const definition = data[0].meanings[0].definitions[0];

        const embed = new EmbedBuilder()
            .setTitle(`📖 ${word}`)
            .setDescription(definition.definition)
            .addFields(
                { name: '📝 Example', value: definition.example || 'No example', inline: false },
                { name: '🎭 Part of Speech', value: data[0].meanings[0].partOfSpeech, inline: true }
            )
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Word not found.');
    }
}