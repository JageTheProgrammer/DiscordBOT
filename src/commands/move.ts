import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, VoiceChannel, MessageFlags, PermissionFlagsBits } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('move')
    .setDescription('Move a member to another voice channel')
    .addUserOption(option =>
        option.setName('target').setDescription('Member to move').setRequired(true)
    )
    .addChannelOption(option =>
        option.setName('channel').setDescription('Destination voice channel').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.MoveMembers);

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const target = interaction.options.getUser('target', true);
    const channel = interaction.options.getChannel('channel', true);
    const member = await interaction.guild.members.fetch(target.id).catch(() => null);

    if (!member) {
        return interaction.reply({ content: '❌ That user is not in this server.', flags: MessageFlags.Ephemeral });
    }

    if (!member.voice.channel) {
        return interaction.reply({ content: '❌ That user is not in a voice channel.', flags: MessageFlags.Ephemeral });
    }

    if (channel.type !== 2) { // 2 = GuildVoice
        return interaction.reply({ content: '❌ Please select a voice channel.', flags: MessageFlags.Ephemeral });
    }

    try {
        await member.voice.setChannel(channel.id);
        await interaction.reply({ content: `✅ Moved ${target.tag} to ${channel}` });
    } catch {
        await interaction.reply({ content: '❌ Failed to move member.', flags: MessageFlags.Ephemeral });
    }
}