import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags, PermissionFlagsBits } from 'discord.js';

const warningHistory = new Map<string, Array<{ reason: string; moderator: string; date: Date }>>();

export const data = new SlashCommandBuilder()
    .setName('warnings')
    .setDescription('Manage warnings')
    .addSubcommand(sub =>
        sub.setName('clear')
            .setDescription('Clear all warnings for a user')
            .addUserOption(opt => 
                opt.setName('target').setDescription('User to clear warnings').setRequired(true)))
    .addSubcommand(sub =>
        sub.setName('remove')
            .setDescription('Remove a specific warning')
            .addUserOption(opt => 
                opt.setName('target').setDescription('User').setRequired(true))
            .addIntegerOption(opt =>
                opt.setName('index')
                    .setDescription('Warning number to remove')
                    .setMinValue(1)
                    .setRequired(true)))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const subcommand = interaction.options.getSubcommand();
    const target = interaction.options.getUser('target', true);

    if (subcommand === 'clear') {
        warningHistory.delete(target.id);
        await interaction.reply({ content: `✅ Cleared all warnings for ${target.tag}.`, flags: MessageFlags.Ephemeral });
    } else if (subcommand === 'remove') {
        const index = interaction.options.getInteger('index', true);
        const warnings = warningHistory.get(target.id) || [];
        
        if (index < 1 || index > warnings.length) {
            return interaction.reply({ content: '❌ Invalid warning index.', flags: MessageFlags.Ephemeral });
        }

        const removed = warnings.splice(index - 1, 1);
        warningHistory.set(target.id, warnings);
        
        await interaction.reply({ 
            content: `✅ Removed warning #${index} for ${target.tag}.\nReason was: ${removed[0].reason}`, 
            flags: MessageFlags.Ephemeral 
        });
    }
}