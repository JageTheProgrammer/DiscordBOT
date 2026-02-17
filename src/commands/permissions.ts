import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('permissions')
    .setDescription('Check a user\'s permissions')
    .addUserOption(option =>
        option.setName('target').setDescription('User to check').setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const target = interaction.options.getUser('target') || interaction.user;
    const member = await interaction.guild.members.fetch(target.id);

    const permissions = member.permissions.toArray().map(p => 
        p.split('_').map(word => word.charAt(0) + word.slice(1).toLowerCase()).join(' ')
    );

    const embed = new EmbedBuilder()
        .setTitle(`🔑 Permissions - ${target.tag}`)
        .setColor(0x5865F2)
        .setDescription(permissions.slice(0, 15).join('\n') + (permissions.length > 15 ? `\n...and ${permissions.length - 15} more` : ''))
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
}