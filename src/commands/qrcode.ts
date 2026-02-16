import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('qrcode')
    .setDescription('Generate a QR code')
    .addStringOption(option =>
        option.setName('text').setDescription('Text or URL to encode').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = encodeURIComponent(interaction.options.getString('text', true));
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${text}`;

    const embed = new EmbedBuilder()
        .setTitle('📱 QR Code')
        .setImage(qrUrl)
        .setColor(0x5865F2)
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
}