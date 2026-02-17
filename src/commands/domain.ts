import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('domain')
    .setDescription('Get domain information')
    .addStringOption(option =>
        option.setName('domain').setDescription('Domain name (e.g., google.com)').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const domain = interaction.options.getString('domain', true).toLowerCase();
    await interaction.deferReply();

    try {
        const response = await fetch(`https://api.domainsdb.info/v1/domains/search?domain=${domain}`);
        const data: any = await response.json();

        if (!data.domains || data.domains.length === 0) {
            return interaction.editReply('❌ Domain not found.');
        }

        const info = data.domains[0];

        const embed = new EmbedBuilder()
            .setTitle(`🌐 Domain Information - ${info.domain}`)
            .addFields(
                { name: '📅 Created', value: info.create_date || 'Unknown', inline: true },
                { name: '📅 Updated', value: info.update_date || 'Unknown', inline: true },
                { name: '📅 Expires', value: info.expiry_date || 'Unknown', inline: true },
                { name: '🏢 Registrar', value: info.registrar || 'Unknown', inline: true },
                { name: '📍 Country', value: info.country || 'Unknown', inline: true }
            )
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Failed to fetch domain information.');
    }
}