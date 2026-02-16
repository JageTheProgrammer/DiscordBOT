import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags, PermissionFlagsBits, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('warn')
    .setDescription('Warn a member')
    .addUserOption(option =>
        option.setName('target').setDescription('Member to warn').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('reason').setDescription('Warning reason').setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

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

    // Store warnings (you'd want to use a database for this)
    const embed = new EmbedBuilder()
        .setTitle('⚠️ Warning Issued')
        .setColor(0xffa500)
        .addFields(
            { name: 'User', value: `${target.tag}`, inline: true },
            { name: 'Moderator', value: interaction.user.tag, inline: true },
            { name: 'Reason', value: reason, inline: false }
        )
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
    
    try {
        await target.send(`You were warned in **${interaction.guild.name}**\nReason: ${reason}`);
    } catch {
        // Can't DM user
    }
}