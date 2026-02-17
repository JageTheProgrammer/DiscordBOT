import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('ip')
    .setDescription('Get information about an IP address')
    .addStringOption(option =>
        option.setName('ip').setDescription('IP address').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const ip = interaction.options.getString('ip', true);
    await interaction.deferReply();

    try {
        const response = await fetch(`http://ip-api.com/json/${ip}`);
        const data: any = await response.json();

        if (data.status === 'fail') {
            return interaction.editReply('❌ Invalid IP address.');
        }

        const embed = new EmbedBuilder()
            .setTitle(`🌐 IP Information - ${data.query}`)
            .addFields(
                { name: '📍 Country', value: data.country || 'Unknown', inline: true },
                { name: '🏙️ City', value: data.city || 'Unknown', inline: true },
                { name: '📮 ZIP', value: data.zip || 'Unknown', inline: true },
                { name: '📡 ISP', value: data.isp || 'Unknown', inline: true },
                { name: '🏢 Organization', value: data.org || 'Unknown', inline: true },
                { name: '🌍 Coordinates', value: `${data.lat || '?'}, ${data.lon || '?'}`, inline: true },
                { name: '⏰ Timezone', value: data.timezone || 'Unknown', inline: true },
                { name: '📱 Mobile', value: data.mobile ? 'Yes' : 'No', inline: true },
                { name: '🚀 Proxy', value: data.proxy ? 'Yes' : 'No', inline: true }
            )
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Failed to fetch IP information.');
    }
}