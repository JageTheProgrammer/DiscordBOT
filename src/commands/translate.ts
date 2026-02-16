import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('translate')
    .setDescription('Translate text')
    .addStringOption(option =>
        option.setName('text').setDescription('Text to translate').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('target').setDescription('Target language (e.g., es, fr, de)').setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = interaction.options.getString('text', true);
    const target = interaction.options.getString('target') || 'en';

    await interaction.deferReply();

    try {
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=auto|${target}`);
        const data: any = await response.json();

        const embed = new EmbedBuilder()
            .setTitle('🌐 Translation')
            .addFields(
                { name: 'Original', value: text },
                { name: `Translated (${target})`, value: data.responseData.translatedText }
            )
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Failed to translate text.');
    }
}