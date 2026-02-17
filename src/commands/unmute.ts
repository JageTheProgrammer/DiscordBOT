import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags, PermissionFlagsBits } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('unmute')
    .setDescription('Unmute a member in voice channel')
    .addUserOption(option =>
        option.setName('target').setDescription('Member to unmute').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.MuteMembers);

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const target = interaction.options.getUser('target', true);
    const member = await interaction.guild.members.fetch(target.id).catch(() => null);

    if (!member) {
        return interaction.reply({ content: '❌ That user is not in this server.', flags: MessageFlags.Ephemeral });
    }

    if (!member.voice.channel) {
        return interaction.reply({ content: '❌ That user is not in a voice channel.', flags: MessageFlags.Ephemeral });
    }

    try {
        await member.voice.setMute(false);
        await interaction.reply({ content: `🔊 Unmuted ${target.tag} in voice.` });
    } catch {
        await interaction.reply({ content: '❌ Failed to unmute member.', flags: MessageFlags.Ephemeral });
    }
}