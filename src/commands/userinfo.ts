import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('userinfo')
  .setDescription('Get information about a user')
  .addUserOption(option =>
    option
      .setName('target')
      .setDescription('The user to get info about')
      .setRequired(false)
  );

export async function execute(interaction: CommandInteraction) {
  if (!interaction.isChatInputCommand()) return;
  
  const targetUser = interaction.options.getUser('target') || interaction.user;
  const member = interaction.guild?.members.cache.get(targetUser.id);
  
  const embed = new EmbedBuilder()
    .setColor(member?.displayColor || 0x0099ff)
    .setTitle(`👤 User Info: ${targetUser.tag}`)
    .setThumbnail(targetUser.displayAvatarURL())
    .addFields(
      { name: '🆔 ID', value: targetUser.id, inline: true },
      { name: '📆 Joined Discord', value: `<t:${Math.floor(targetUser.createdTimestamp / 1000)}:R>`, inline: true }
    )
    .setTimestamp()
    .setFooter({ text: `Requested by ${interaction.user.tag}` });

  // Add server-specific info if available
  if (member) {
    embed.addFields(
      { name: '📥 Joined Server', value: `<t:${Math.floor(member.joinedTimestamp! / 1000)}:R>`, inline: true },
      { name: '🎭 Roles', value: member.roles.cache.map(r => r.toString()).join(' ') || 'None', inline: false }
    );
    
    if (member.premiumSinceTimestamp) {
      embed.addFields({ 
        name: '✨ Boosting Since', 
        value: `<t:${Math.floor(member.premiumSinceTimestamp / 1000)}:R>`, 
        inline: true 
      });
    }
  } else {
    embed.addFields({ 
      name: '📍 Location', 
      value: 'Viewing from DMs (server info unavailable)', 
      inline: false 
    });
  }

  await interaction.reply({ embeds: [embed] });
}