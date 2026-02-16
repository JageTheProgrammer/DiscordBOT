import { SlashCommandBuilder } from '@discordjs/builders';
import type { CommandInteraction } from 'discord.js';
import dotenv from 'dotenv';
import Groq from 'groq-sdk';
dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export const data = new SlashCommandBuilder()
  .setName('ask')
  .setDescription('Ask AI using Groq')
  .addStringOption(option =>
    option
      .setName('question')
      .setDescription('Your question')
      .setRequired(true)
  )
  .addStringOption(option =>
    option
      .setName('model')
      .setDescription('Choose the model (optional)')
      .setRequired(false)
      .addChoices(
        { name: 'Llama 3.3 70B (Latest)', value: 'llama-3.3-70b-versatile' },
        { name: 'Llama 3.1 70B', value: 'llama-3.1-70b-versatile' },
        { name: 'Llama 3.1 8B', value: 'llama-3.1-8b-instant' },
        { name: 'Mixtral 8x7B', value: 'mixtral-8x7b-32768' },
        { name: 'Gemma 2 9B', value: 'gemma2-9b-it' }
      )
  );

export async function execute(interaction: CommandInteraction) {
  if (!interaction.isChatInputCommand()) return;

  const question = interaction.options.getString('question', true);
  const model = interaction.options.getString('model') ?? 'llama-3.3-70b-versatile';

  await interaction.deferReply();

  try {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: question,
        }
      ],
      model: model,
      temperature: 0.7,
      max_tokens: 1024,
    });

    let reply = completion.choices[0]?.message?.content || 'No response.';
    if (reply.length > 1900) reply = reply.slice(0, 1900) + '...';

    await interaction.editReply(reply);
  } catch (err) {
    console.error('Groq API error:', err);
    await interaction.editReply('❌ AI request failed. Check the console for details.');
  }
}