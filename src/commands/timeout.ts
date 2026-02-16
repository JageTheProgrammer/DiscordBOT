import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags, PermissionFlagsBits } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('timeout')
    .setDescription('Timeout a member')
    .addUserOption(option =>
        option.setName('target').setDescription('Member to timeout').setRequired(true)
    )
    .addIntegerOption(option =>
        option.setName('minutes').setDescription('Timeout duration in minutes').setRequired(true).setMinValue(1)
    )
    .addStringOption(option =>
        option.setName('reason').setDescription('Timeout reason').setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const target = interaction.options.getUser('target', true);
    const minutes = interaction.options.getInteger('minutes', true);
    const reason = interaction.options.getString('reason') || 'No reason provided';
    const member = await interaction.guild.members.fetch(target.id).catch(() => null);

    if (!member) {
        return interaction.reply({ content: '❌ That user is not in this server.', flags: MessageFlags.Ephemeral });
    }

    if (!member.moderatable) {
        return interaction.reply({ content: '❌ I cannot timeout that member.', flags: MessageFlags.Ephemeral });
    }

    try {
        await member.timeout(minutes * 60 * 1000, reason);
        await interaction.reply({ content: `✅ Timed out ${target.tag} for ${minutes} minute(s)\nReason: ${reason}` });
    } catch (error) {
        await interaction.reply({ content: '❌ Failed to timeout member.', flags: MessageFlags.Ephemeral });
    }
}