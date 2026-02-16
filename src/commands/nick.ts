import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags, PermissionFlagsBits } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('nick')
    .setDescription('Change nickname of a member')
    .addUserOption(option =>
        option.setName('target').setDescription('Member to rename').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('nickname').setDescription('New nickname').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageNicknames);

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const target = interaction.options.getUser('target', true);
    const nickname = interaction.options.getString('nickname', true);
    const member = await interaction.guild.members.fetch(target.id).catch(() => null);

    if (!member) {
        return interaction.reply({ content: '❌ That user is not in this server.', flags: MessageFlags.Ephemeral });
    }

    try {
        await member.setNickname(nickname);
        await interaction.reply({ content: `✅ Changed ${target.tag}'s nickname to **${nickname}**` });
    } catch {
        await interaction.reply({ content: '❌ Failed to change nickname.', flags: MessageFlags.Ephemeral });
    }
}