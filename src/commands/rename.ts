import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags, PermissionFlagsBits, GuildChannel } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('rename')
    .setDescription('Rename a channel')
    .addStringOption(option =>
        option.setName('name').setDescription('New channel name').setRequired(true)
    )
    .addChannelOption(option =>
        option.setName('channel').setDescription('Channel to rename').setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const newName = interaction.options.getString('name', true);
    const channel = interaction.options.getChannel('channel') || interaction.channel;

    if (!channel || !('name' in channel) || !('setName' in channel)) {
        return interaction.reply({ content: '❌ Invalid channel or cannot rename this channel.', flags: MessageFlags.Ephemeral });
    }

    try {
        const guildChannel = channel as GuildChannel;
        await guildChannel.setName(newName);
        await interaction.reply(`✅ Renamed channel to **${newName}**`);
    } catch {
        await interaction.reply({ content: '❌ Failed to rename channel.', flags: MessageFlags.Ephemeral });
    }
}