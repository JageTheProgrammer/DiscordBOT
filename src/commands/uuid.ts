import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';
import { randomUUID } from 'crypto';

export const data = new SlashCommandBuilder()
    .setName('uuid')
    .setDescription('Generate a random UUID');

export async function execute(interaction: CommandInteraction) {
    const uuid = randomUUID();
    await interaction.reply(`🆔 **UUID:** \`${uuid}\``);
}