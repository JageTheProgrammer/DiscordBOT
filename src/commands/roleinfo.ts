import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags, Role } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('roleinfo')
    .setDescription('Get information about a role')
    .addRoleOption(option =>
        option
            .setName('role')
            .setDescription('The role to get info about')
            .setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({
            content: '❌ This command can only be used in a server.',
            flags: MessageFlags.Ephemeral
        });
    }

    const role = interaction.options.getRole('role', true) as Role;
    
    // Get members with this role
    const members = interaction.guild.members.cache.filter(m => m.roles.cache.has(role.id));
    const memberCount = members.size;
    
    // Get role permissions properly
    let permissionsList: string[] = [];
    try {
        // Handle permissions based on type
        if (role.permissions && 'toArray' in role.permissions) {
            const perms = role.permissions.toArray();
            permissionsList = perms.map((p: string) => 
                p.split('_').map((word: string) => word.charAt(0) + word.slice(1).toLowerCase()).join(' ')
            );
        }
    } catch (error) {
        console.error('Error getting permissions:', error);
    }

    // Get color as hex
    const hexColor = role.hexColor || '#000000';
    
    // Get creation time
    const createdTimestamp = role.createdTimestamp || Date.now();

    const embed = new EmbedBuilder()
        .setTitle(`📋 Role Info: ${role.name}`)
        .setColor(role.color || 0x5865F2)
        .addFields(
            { name: '🆔 ID', value: `\`${role.id}\``, inline: true },
            { name: '👥 Members', value: `${memberCount} members`, inline: true },
            { name: '🎨 Color', value: hexColor, inline: true },
            { name: '📅 Created', value: `<t:${Math.floor(createdTimestamp / 1000)}:R>`, inline: true },
            { name: '📍 Position', value: `${role.position}`, inline: true },
            { name: '🔒 Hoisted', value: role.hoist ? 'Yes' : 'No', inline: true },
            { name: '📢 Mentionable', value: role.mentionable ? 'Yes' : 'No', inline: true }
        )
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    // Add permissions if any
    if (permissionsList.length > 0) {
        embed.addFields({ 
            name: '⚙️ Key Permissions', 
            value: permissionsList.slice(0, 5).join(', ') || 'None', 
            inline: false 
        });
    }

    // Add member sample if any
    if (memberCount > 0) {
        const memberList = members.map(m => m.user.tag).slice(0, 5).join('\n');
        embed.addFields({ 
            name: '👤 Members (sample)', 
            value: memberList + (memberCount > 5 ? `\n...and ${memberCount - 5} more` : ''), 
            inline: false 
        });
    }

    await interaction.reply({ embeds: [embed] });
}