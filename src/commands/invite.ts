import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('invite')
    .setDescription('Get bot invite link');

export async function execute(interaction: CommandInteraction) {
    const clientId = interaction.client.user?.id;
    const inviteLink = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&permissions=8&scope=bot%20applications.commands`;

    const embed = new EmbedBuilder()
        .setTitle('📨 Invite Me!')
        .setDescription(`[Click here to invite me to your server](${inviteLink})`)
        .setColor(0x5865F2)
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
}