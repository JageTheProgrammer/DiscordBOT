import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('currency')
    .setDescription('Convert currencies')
    .addNumberOption(option =>
        option.setName('amount').setDescription('Amount to convert').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('from').setDescription('From currency (e.g., USD)').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('to').setDescription('To currency (e.g., EUR)').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const amount = interaction.options.getNumber('amount', true);
    const from = interaction.options.getString('from', true).toUpperCase();
    const to = interaction.options.getString('to', true).toUpperCase();

    await interaction.deferReply();

    try {
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data: any = await response.json();

        if (!data.rates || !data.rates[to]) {
            return interaction.editReply('❌ Invalid currency code.');
        }

        const rate = data.rates[to];
        const converted = amount * rate;

        const embed = new EmbedBuilder()
            .setTitle('💱 Currency Converter')
            .setDescription(`${amount} ${from} = **${converted.toFixed(2)} ${to}**`)
            .addFields(
                { name: '📊 Exchange Rate', value: `1 ${from} = ${rate.toFixed(4)} ${to}`, inline: true },
                { name: '📅 Last Updated', value: new Date().toLocaleDateString(), inline: true }
            )
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch (error) {
        await interaction.editReply('❌ Failed to fetch exchange rates.');
    }
}