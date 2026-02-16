import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('servers')
    .setDescription('List all servers the bot is in (owner only)');

export async function execute(interaction: CommandInteraction) {
    // Check if user is bot owner
    if (interaction.user.id !== process.env.OWNER_ID) {
        return interaction.reply({ 
            content: '❌ Only the bot owner can use this command.', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const guilds = interaction.client.guilds.cache;
    
    const embed = new EmbedBuilder()
        .setTitle('📊 Bot Servers')
        .setDescription(`I am in **${guilds.size}** servers`)
        .setColor(0x5865F2)
        .setTimestamp();

    // Calculate totals
    const totalMembers = guilds.reduce((acc, guild) => acc + guild.memberCount, 0);
    const totalChannels = guilds.reduce((acc, guild) => acc + guild.channels.cache.size, 0);
    
    embed.addFields(
        { name: '📊 Total Servers', value: guilds.size.toString(), inline: true },
        { name: '👥 Total Members', value: totalMembers.toLocaleString(), inline: true },
        { name: '💬 Total Channels', value: totalChannels.toLocaleString(), inline: true }
    );

    // List top 10 servers
    let serverList = '';
    const sortedGuilds = guilds.sort((a, b) => b.memberCount - a.memberCount);
    
    let index = 0;
    sortedGuilds.forEach((guild) => {
        if (index < 10) {
            serverList += `**${index + 1}.** ${guild.name} (${guild.memberCount} members)\n`;
            index++;
        }
    });
    
    if (serverList) {
        embed.addFields({ name: '📋 Top Servers', value: serverList });
    }
    
    if (guilds.size > 10) {
        embed.setFooter({ text: `And ${guilds.size - 10} more servers...` });
    }

    await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
}