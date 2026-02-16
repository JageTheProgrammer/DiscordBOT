import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('avatar')
  .setDescription("Get a user's avatar")
  .addUserOption(option =>
    option
      .setName('target')
      .setDescription('The user whose avatar to show')
      .setRequired(false)
  );

export async function execute(interaction: CommandInteraction) {
  if (!interaction.isChatInputCommand()) return;
  
  const target = interaction.options.getUser('target') || interaction.user;
  
  const embed = new EmbedBuilder()
    .setColor(0x0099ff)
    .setTitle(`${target.username}'s Avatar`)
    .setImage(target.displayAvatarURL({ size: 1024 }))
    .setTimestamp()
    .setFooter({ text: `Requested by ${interaction.user.tag}` });

  await interaction.reply({ embeds: [embed] });
}