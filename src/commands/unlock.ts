import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, TextChannel, PermissionFlagsBits, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('unlock')
    .setDescription('Unlock a channel')
    .addChannelOption(option =>
        option.setName('channel').setDescription('Channel to unlock').setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const channel = (interaction.options.getChannel('channel') || interaction.channel) as TextChannel;
    
    try {
        await channel.permissionOverwrites.edit(interaction.guild.roles.everyone, {
            SendMessages: null
        });
        await interaction.reply({ content: `🔓 Unlocked ${channel}` });
    } catch {
        await interaction.reply({ content: '❌ Failed to unlock channel.', flags: MessageFlags.Ephemeral });
    }
}