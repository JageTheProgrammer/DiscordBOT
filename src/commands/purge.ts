import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, TextChannel, PermissionFlagsBits, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('purge')
    .setDescription('Purge messages from a user')
    .addUserOption(option =>
        option.setName('target').setDescription('User to purge messages from').setRequired(true)
    )
    .addIntegerOption(option =>
        option.setName('amount')
            .setDescription('Number of messages to check (1-100)')
            .setMinValue(1)
            .setMaxValue(100)
            .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages);

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const target = interaction.options.getUser('target', true);
    const amount = interaction.options.getInteger('amount', true);
    const channel = interaction.channel as TextChannel;

    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    try {
        const messages = await channel.messages.fetch({ limit: 100 });
        const userMessages = messages.filter(m => m.author.id === target.id).first(amount);
        
        if (userMessages.length === 0) {
            return interaction.editReply(`❌ No messages from ${target.tag} found.`);
        }
        
        await channel.bulkDelete(userMessages, true);
        await interaction.editReply(`✅ Deleted ${userMessages.length} messages from ${target.tag}`);
    } catch (error) {
        await interaction.editReply('❌ Failed to purge messages.');
    }
}