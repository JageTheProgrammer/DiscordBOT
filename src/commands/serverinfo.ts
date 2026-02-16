import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, ChannelType, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('serverinfo')
  .setDescription('Get information about the server');

export async function execute(interaction: CommandInteraction) {

  if (!interaction.inGuild()) {
    return interaction.reply({
      content: '❌ This command can only be used in a server.',
      flags: MessageFlags.Ephemeral
    });
  }

  try {
    await interaction.deferReply({
      flags: MessageFlags.Ephemeral
    });

    const guild = interaction.guild!;
    const owner = guild.members.cache.get(guild.ownerId);

    const embed = new EmbedBuilder()
      .setTitle(guild.name)
      .setColor(0x0099ff)
      .setThumbnail(guild.iconURL({ size: 1024 }) ?? null)
      .addFields(
        {
          name: '📊 General',
          value: [
            `**Owner:** ${owner?.user.tag ?? 'Unknown'}`,
            `**ID:** ${guild.id}`,
            `**Created:** <t:${Math.floor(guild.createdTimestamp / 1000)}:R>`,
            `**Verification:** ${guild.verificationLevel}`
          ].join('\n'),
          inline: false
        },
        {
          name: '👥 Members',
          value: `**Total:** ${guild.memberCount}`,
          inline: true
        },
        {
          name: '💬 Channels',
          value: [
            `**Text:** ${guild.channels.cache.filter(c => c.type === ChannelType.GuildText).size}`,
            `**Voice:** ${guild.channels.cache.filter(c => c.type === ChannelType.GuildVoice).size}`,
            `**Categories:** ${guild.channels.cache.filter(c => c.type === ChannelType.GuildCategory).size}`
          ].join('\n'),
          inline: true
        }
      )
      .setTimestamp()
      .setFooter({ text: `Requested by ${interaction.user.tag}` });

    const banner = guild.bannerURL({ size: 1024 });
    if (banner) embed.setImage(banner);

    await interaction.editReply({ embeds: [embed] });

  } catch (error) {
    console.error('Serverinfo error:', error);

    if (interaction.deferred || interaction.replied) {
      await interaction.editReply({
        content: '❌ An error occurred while fetching server information.'
      });
    } else {
      await interaction.reply({
        content: '❌ An error occurred while fetching server information.',
        flags: MessageFlags.Ephemeral
      });
    }
  }
}
