import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('vaporwave')
    .setDescription('Convert text to ｖａｐｏｒｗａｖｅ')
    .addStringOption(option =>
        option.setName('text').setDescription('Text to convert').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = interaction.options.getString('text', true);
    
    const vaporwave = text.split('').map(char => {
        const code = char.charCodeAt(0);
        // Convert to full-width characters
        if (code >= 33 && code <= 126) {
            return String.fromCharCode(code + 65248);
        }
        return char;
    }).join('');

    await interaction.reply(vaporwave);
}