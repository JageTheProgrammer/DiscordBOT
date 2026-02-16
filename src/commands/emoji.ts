import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('emoji')
    .setDescription('List all emojis in the server');

export async function execute(interaction: CommandInteraction) {
    if (!interaction.guild) {
        return interaction.reply({
            content: '❌ This command can only be used in a server.',
            flags: MessageFlags.Ephemeral
        });
    }

    const emojis = interaction.guild.emojis.cache;
    
    if (emojis.size === 0) {
        return interaction.reply({
            content: '❌ This server has no custom emojis.',
            flags: MessageFlags.Ephemeral
        });
    }

    const static_emojis = emojis.filter(e => !e.animated);
    const animated_emojis = emojis.filter(e => e.animated);

    const embed = new EmbedBuilder()
        .setTitle(`😊 Emojis in ${interaction.guild.name}`)
        .setColor(0x5865F2)
        .addFields(
            { name: '📊 Total', value: `${emojis.size}`, inline: true },
            { name: '🖼️ Static', value: `${static_emojis.size}`, inline: true },
            { name: '🎥 Animated', value: `${animated_emojis.size}`, inline: true }
        )
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    // Add static emojis
    if (static_emojis.size > 0) {
        const staticList = static_emojis.map(e => `<:${e.name}:${e.id}>`).slice(0, 20).join(' ');
        embed.addFields({ 
            name: '🖼️ Static Emojis', 
            value: staticList + (static_emojis.size > 20 ? `\n...and ${static_emojis.size - 20} more` : ''), 
            inline: false 
        });
    }

    // Add animated emojis
    if (animated_emojis.size > 0) {
        const animatedList = animated_emojis.map(e => `<a:${e.name}:${e.id}>`).slice(0, 20).join(' ');
        embed.addFields({ 
            name: '🎥 Animated Emojis', 
            value: animatedList + (animated_emojis.size > 20 ? `\n...and ${animated_emojis.size - 20} more` : ''), 
            inline: false 
        });
    }

    await interaction.reply({ embeds: [embed] });
}