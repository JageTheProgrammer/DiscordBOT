import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, TextChannel, PermissionFlagsBits, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('slowmode')
    .setDescription('Set slowmode in channel')
    .addIntegerOption(option =>
        option.setName('seconds')
            .setDescription('Slowmode in seconds (0 to disable)')
            .setRequired(true)
            .setMinValue(0)
            .setMaxValue(21600)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const seconds = interaction.options.getInteger('seconds', true);
    const channel = interaction.channel as TextChannel;

    try {
        await channel.setRateLimitPerUser(seconds);
        await interaction.reply({ 
            content: `⏱️ Slowmode set to **${seconds}** second${seconds !== 1 ? 's' : ''}` 
        });
    } catch {
        await interaction.reply({ content: '❌ Failed to set slowmode.', flags: MessageFlags.Ephemeral });
    }
}