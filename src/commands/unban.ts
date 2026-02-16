import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags, PermissionFlagsBits } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('unban')
    .setDescription('Unban a user')
    .addStringOption(option =>
        option.setName('userid').setDescription('User ID to unban').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers);

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const userId = interaction.options.getString('userid', true);

    try {
        await interaction.guild.bans.remove(userId);
        await interaction.reply({ content: `✅ Unbanned user with ID: ${userId}` });
    } catch {
        await interaction.reply({ content: '❌ Failed to unban user. Check the ID.', flags: MessageFlags.Ephemeral });
    }
}