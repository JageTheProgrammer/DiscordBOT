import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('support')
    .setDescription('Get support server link');

export async function execute(interaction: CommandInteraction) {
    const embed = new EmbedBuilder()
        .setTitle('🆘 Support')
        .setDescription('Join our support server for help: https://discord.gg/yourserver')
        .setColor(0x5865F2)
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
}