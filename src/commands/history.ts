import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags, PermissionFlagsBits } from 'discord.js';

// Simple in-memory storage (use database in production)
const warningHistory = new Map<string, Array<{ reason: string; moderator: string; date: Date }>>();

export const data = new SlashCommandBuilder()
    .setName('history')
    .setDescription('View warning history for a user')
    .addUserOption(option =>
        option.setName('target').setDescription('User to check').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const target = interaction.options.getUser('target', true);
    const warnings = warningHistory.get(target.id) || [];

    const embed = new EmbedBuilder()
        .setTitle(`📋 Warning History - ${target.tag}`)
        .setColor(0x5865F2)
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    if (warnings.length === 0) {
        embed.setDescription('✅ This user has no warnings.');
    } else {
        embed.setDescription(`**Total Warnings:** ${warnings.length}`);
        warnings.forEach((warning, index) => {
            embed.addFields({
                name: `Warning #${index + 1}`,
                value: `**Reason:** ${warning.reason}\n**Moderator:** ${warning.moderator}\n**Date:** <t:${Math.floor(warning.date.getTime() / 1000)}:R>`,
                inline: false
            });
        });
    }

    await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
}

// Export for use in warn command
export function addWarning(userId: string, reason: string, moderator: string) {
    if (!warningHistory.has(userId)) {
        warningHistory.set(userId, []);
    }
    warningHistory.get(userId)!.push({ reason, moderator, date: new Date() });
}