import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('firstmessage')
    .setDescription('Get the first message in this channel');

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.channel || !interaction.channel.isTextBased()) {
        return interaction.reply({ content: '❌ This command can only be used in text channels.', flags: MessageFlags.Ephemeral });
    }

    await interaction.deferReply();

    try {
        const messages = await interaction.channel.messages.fetch({ after: '0', limit: 1 });
        const firstMessage = messages.first();

        if (!firstMessage) {
            return interaction.editReply('❌ Could not find the first message.');
        }

        const embed = new EmbedBuilder()
            .setTitle('📜 First Message in Channel')
            .setDescription(firstMessage.content || '*No content*')
            .addFields(
                { name: '👤 Author', value: firstMessage.author.tag, inline: true },
                { name: '📅 Date', value: `<t:${Math.floor(firstMessage.createdTimestamp / 1000)}:F>`, inline: true },
                { name: '🔗 Jump', value: `[Click here](${firstMessage.url})`, inline: true }
            )
            .setThumbnail(firstMessage.author.displayAvatarURL())
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        if (firstMessage.attachments.size > 0) {
            embed.setImage(firstMessage.attachments.first()!.url);
        }

        await interaction.editReply({ embeds: [embed] });
    } catch (error) {
        await interaction.editReply('❌ Failed to fetch first message.');
    }
}