import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('timezone')
    .setDescription('Get time in different timezone')
    .addStringOption(option =>
        option.setName('location')
            .setDescription('City or timezone (e.g., London, America/New_York)')
            .setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const location = interaction.options.getString('location', true);
    await interaction.deferReply();

    try {
        const response = await fetch(`https://worldtimeapi.org/api/timezone/${encodeURIComponent(location.replace(' ', '_'))}`);
        
        if (!response.ok) {
            // Try as city
            const cityResponse = await fetch(`https://worldtimeapi.org/api/timezone/Europe/${encodeURIComponent(location)}`);
            if (!cityResponse.ok) throw new Error();
            const cityData: any = await cityResponse.json();
            
            const embed = new EmbedBuilder()
                .setTitle('🕐 Time Information')
                .addFields(
                    { name: '📍 Location', value: location, inline: true },
                    { name: '🕒 Current Time', value: new Date(cityData.datetime).toLocaleString(), inline: true },
                    { name: '🌍 Timezone', value: cityData.timezone, inline: true },
                    { name: '🔢 UTC Offset', value: cityData.utc_offset, inline: true },
                    { name: '☀️ DST', value: cityData.dst ? 'Yes' : 'No', inline: true }
                )
                .setColor(0x5865F2)
                .setFooter({ text: `Requested by ${interaction.user.tag}` })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } else {
            const data: any = await response.json();
            
            const embed = new EmbedBuilder()
                .setTitle('🕐 Time Information')
                .addFields(
                    { name: '📍 Location', value: location, inline: true },
                    { name: '🕒 Current Time', value: new Date(data.datetime).toLocaleString(), inline: true },
                    { name: '🌍 Timezone', value: data.timezone, inline: true },
                    { name: '🔢 UTC Offset', value: data.utc_offset, inline: true },
                    { name: '☀️ DST', value: data.dst ? 'Yes' : 'No', inline: true }
                )
                .setColor(0x5865F2)
                .setFooter({ text: `Requested by ${interaction.user.tag}` })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        }
    } catch {
        await interaction.editReply('❌ Location not found. Try using format: "London" or "America/New_York"');
    }
}