import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags, AuditLogEvent, GuildAuditLogsEntry } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('audit')
    .setDescription('View server audit logs (owner only)')
    .addIntegerOption(option =>
        option.setName('limit')
            .setDescription('Number of entries (1-20)')
            .setMinValue(1)
            .setMaxValue(20)
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }
    
    if (interaction.user.id !== process.env.OWNER_ID) {
        return interaction.reply({ 
            content: '❌ Only the bot owner can use this command.', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const limit = interaction.options.getInteger('limit') || 10;
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    try {
        const auditLogs = await interaction.guild.fetchAuditLogs({ limit });
        
        const entries = auditLogs.entries.map((entry: GuildAuditLogsEntry) => {
            const action = Object.keys(AuditLogEvent).find(
                key => AuditLogEvent[key as keyof typeof AuditLogEvent] === entry.action
            ) || 'Unknown';
            
            let targetName = 'Unknown';
            if (entry.target) {
                if ('tag' in entry.target) {
                    targetName = (entry.target as any).tag;
                } else if ('name' in entry.target) {
                    targetName = (entry.target as any).name;
                } else if ('id' in entry.target) {
                    targetName = (entry.target as any).id;
                }
            }
            
            return {
                user: entry.executor?.tag || 'Unknown',
                action,
                target: targetName,
                reason: entry.reason || 'No reason',
                time: entry.createdTimestamp
            };
        });
        
        const embed = new EmbedBuilder()
            .setTitle(`📋 Audit Logs (Last ${limit} entries)`)
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();
        
        entries.forEach((entry, index) => {
            embed.addFields({
                name: `${index + 1}. ${entry.action}`,
                value: `**User:** ${entry.user}\n**Target:** ${entry.target}\n**Reason:** ${entry.reason}\n**Time:** <t:${Math.floor(entry.time / 1000)}:R>`,
                inline: false
            });
        });
        
        await interaction.editReply({ embeds: [embed] });
    } catch (error) {
        console.error(error);
        await interaction.editReply('❌ Failed to fetch audit logs. Missing permissions?');
    }
}