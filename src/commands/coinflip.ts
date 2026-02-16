import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('coinflip')
  .setDescription('Flip a coin!')
  .addStringOption(option =>
    option
      .setName('call')
      .setDescription('Call heads or tails')
      .setRequired(false)
      .addChoices(
        { name: 'Heads', value: 'heads' },
        { name: 'Tails', value: 'tails' }
      )
  );

export async function execute(interaction: CommandInteraction) {
  if (!interaction.isChatInputCommand()) return;
  
  const call = interaction.options.getString('call');
  const result = Math.random() < 0.5 ? 'heads' : 'tails';
  
  let response = `🪙 The coin landed on **${result}**!`;
  
  if (call) {
    if (call === result) {
      response = `🎉 **You won!** The coin landed on **${result}**!`;
    } else {
      response = `😢 **You lost!** The coin landed on **${result}**!`;
    }
  }

  await interaction.reply(response);
}