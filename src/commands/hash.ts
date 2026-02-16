import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';
import { createHash } from 'crypto';

export const data = new SlashCommandBuilder()
    .setName('hash')
    .setDescription('Generate hash of text')
    .addStringOption(option =>
        option.setName('text').setDescription('Text to hash').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('algorithm')
            .setDescription('Hash algorithm')
            .addChoices(
                { name: 'MD5', value: 'md5' },
                { name: 'SHA-1', value: 'sha1' },
                { name: 'SHA-256', value: 'sha256' },
                { name: 'SHA-512', value: 'sha512' }
            )
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = interaction.options.getString('text', true);
    const algorithm = interaction.options.getString('algorithm') || 'sha256';
    
    const hash = createHash(algorithm).update(text).digest('hex');

    await interaction.reply(`🔒 **${algorithm.toUpperCase()} Hash:** \`${hash}\``);
}