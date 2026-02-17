import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags, PermissionFlagsBits } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('voicekick')
    .setDescription('Kick a member from voice channel (disconnect)')
    .addUserOption(option =>
        option.setName('target').setDescription('Member to voice kick').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('reason').setDescription('Kick reason').setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.MoveMembers);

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
        await member.voice.disconnect(reason);
        await interaction.reply({ content: `👢 Voice kicked ${target.tag} from voice.\nReason: ${reason}` });
    } catch {
        await interaction.reply({ content: '❌ Failed to voice kick member.', flags: MessageFlags.Ephemeral });
    }
}