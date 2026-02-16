import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('emojistats')
    .setDescription('Get emoji statistics for the server');

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }

    const emojis = interaction.guild.emojis.cache;
    const staticEmojis = emojis.filter(e => !e.animated);
    const animatedEmojis = emojis.filter(e => e.animated);
    
    const totalSlots = interaction.guild.premiumTier === 3 ? 250 : 
                       interaction.guild.premiumTier === 2 ? 150 : 
                       interaction.guild.premiumTier === 1 ? 100 : 50;
    
    const usedSlots = emojis.size;
    const remainingSlots = totalSlots - usedSlots;

    const embed = new EmbedBuilder()
        .setTitle(`😊 Emoji Statistics - ${interaction.guild.name}`)
        .setColor(0x5865F2)
        .addFields(
            { name: '📊 Total Emojis', value: emojis.size.toString(), inline: true },
            { name: '🖼️ Static', value: staticEmojis.size.toString(), inline: true },
            { name: '🎥 Animated', value: animatedEmojis.size.toString(), inline: true },
            { name: '📦 Total Slots', value: totalSlots.toString(), inline: true },
            { name: '📈 Used Slots', value: usedSlots.toString(), inline: true },
            { name: '📉 Remaining', value: remainingSlots.toString(), inline: true }
        )
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
}