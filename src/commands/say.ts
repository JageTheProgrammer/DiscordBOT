import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags, TextChannel } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('say')
    .setDescription('Make the bot say something')
    .addStringOption(option =>
        option
            .setName('message')
            .setDescription('Message to say')
            .setRequired(true)
    )
    .addBooleanOption(option =>
        option
            .setName('embed')
            .setDescription('Send as embed?')
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const message = interaction.options.getString('message', true);
    const useEmbed = interaction.options.getBoolean('embed') ?? false;

    // Check permissions
    if (!interaction.memberPermissions?.has('ManageMessages')) {
        return interaction.reply({
            content: '❌ You need `Manage Messages` permission to use this command.',
            flags: MessageFlags.Ephemeral
        });
    }

    // Check if channel is a text channel
    if (!interaction.channel || !interaction.channel.isTextBased()) {
        return interaction.reply({
            content: '❌ This command can only be used in text channels.',
            flags: MessageFlags.Ephemeral
        });
    }

    const channel = interaction.channel as TextChannel;

    // Send confirmation
    await interaction.reply({ content: '✅ Message sent!', flags: MessageFlags.Ephemeral });

    // Send the actual message
    if (useEmbed) {
        const embed = new EmbedBuilder()
            .setDescription(message)
            .setColor(0x5865F2)
            .setFooter({ text: `Sent by ${interaction.user.tag}` })
            .setTimestamp();
        
        await channel.send({ embeds: [embed] });
    } else {
        await channel.send(message);
    }
}