import { SlashCommandBuilder } from '@discordjs/builders';
import type { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('ping')
  .setDescription('Check bot latency');

export async function execute(interaction: CommandInteraction) {
  const sent = await interaction.reply({ 
    content: 'Pinging...', 
    fetchReply: true 
  });
  
  const latency = sent.createdTimestamp - interaction.createdTimestamp;
  
  await interaction.editReply({
    content: `🏓 **Pong!**\nBot Latency: \`${latency}ms\`\nAPI Latency: \`${Math.round(interaction.client.ws.ping)}ms\``
  });
}