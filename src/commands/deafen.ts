import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags, PermissionFlagsBits } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('deafen')
    .setDescription('Deafen a member in voice channel')
    .addUserOption(option =>
        option.setName('target').setDescription('Member to deafen').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('reason').setDescription('Deafen reason').setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.DeafenMembers);

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const target = interaction.options.getUser('target', true);
    const reason = interaction.options.getString('reason') || 'No reason provided';
    const member = await interaction.guild.members.fetch(target.id).catch(() => null);

    if (!member) {
        return interaction.reply({ content: '❌ That user is not in this server.', flags: MessageFlags.Ephemeral });
    }

    if (!member.voice.channel) {
        return interaction.reply({ content: '❌ That user is not in a voice channel.', flags: MessageFlags.Ephemeral });
    }

    try {
        await member.voice.setDeaf(true, reason);
        await interaction.reply({ content: `🔇 Deafened ${target.tag} in voice.\nReason: ${reason}` });
    } catch {
        await interaction.reply({ content: '❌ Failed to deafen member.', flags: MessageFlags.Ephemeral });
    }
}