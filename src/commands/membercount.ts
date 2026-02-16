import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('membercount')
    .setDescription('Get member count information');

export async function execute(interaction: CommandInteraction) {
    if (!interaction.guild) {
        return interaction.reply({
            content: '❌ This command can only be used in a server.',
            flags: MessageFlags.Ephemeral
        });
    }

    await interaction.deferReply();

    const guild = interaction.guild;
    
    // Get member counts
    const total = guild.memberCount;
    const humans = guild.members.cache.filter(m => !m.user.bot).size;
    const bots = guild.members.cache.filter(m => m.user.bot).size;
    
    // Get online status counts
    const online = guild.members.cache.filter(m => m.presence?.status === 'online').size;
    const idle = guild.members.cache.filter(m => m.presence?.status === 'idle').size;
    const dnd = guild.members.cache.filter(m => m.presence?.status === 'dnd').size;
    const offline = total - (online + idle + dnd);

    const embed = new EmbedBuilder()
        .setTitle(`👥 Member Count - ${guild.name}`)
        .setColor(0x5865F2)
        .addFields(
            {
                name: '📊 Total',
                value: `**${total}** members`,
                inline: false
            },
            {
                name: '👤 Humans',
                value: `**${humans}** (${Math.round((humans/total)*100)}%)`,
                inline: true
            },
            {
                name: '🤖 Bots',
                value: `**${bots}** (${Math.round((bots/total)*100)}%)`,
                inline: true
            },
            {
                name: '🟢 Online',
                value: `**${online}**`,
                inline: true
            },
            {
                name: '🌙 Idle',
                value: `**${idle}**`,
                inline: true
            },
            {
                name: '⛔ DND',
                value: `**${dnd}**`,
                inline: true
            },
            {
                name: '⚫ Offline',
                value: `**${offline}**`,
                inline: true
            }
        )
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
}