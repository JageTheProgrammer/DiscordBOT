import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags, PermissionFlagsBits } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Kick a member from the server')
    .addUserOption(option =>
        option.setName('target').setDescription('Member to kick').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('reason').setDescription('Kick reason').setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers);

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

    if (!member.kickable) {
        return interaction.reply({ content: '❌ I cannot kick that member.', flags: MessageFlags.Ephemeral });
    }

    try {
        await member.kick(reason);
        await interaction.reply({ content: `✅ Kicked ${target.tag}\nReason: ${reason}` });
        
        // Try to DM the user
        try {
            await target.send(`You were kicked from **${interaction.guild.name}**\nReason: ${reason}`);
        } catch {
            // Can't DM user
        }
    } catch (error) {
        await interaction.reply({ content: '❌ Failed to kick member.', flags: MessageFlags.Ephemeral });
    }
}