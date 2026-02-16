import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

const emojiMap: Record<string, string> = {
    'a': '🇦', 'b': '🇧', 'c': '🇨', 'd': '🇩', 'e': '🇪',
    'f': '🇫', 'g': '🇬', 'h': '🇭', 'i': '🇮', 'j': '🇯',
    'k': '🇰', 'l': '🇱', 'm': '🇲', 'n': '🇳', 'o': '🇴',
    'p': '🇵', 'q': '🇶', 'r': '🇷', 's': '🇸', 't': '🇹',
    'u': '🇺', 'v': '🇻', 'w': '🇼', 'x': '🇽', 'y': '🇾',
    'z': '🇿', '0': '0️⃣', '1': '1️⃣', '2': '2️⃣', '3': '3️⃣',
    '4': '4️⃣', '5': '5️⃣', '6': '6️⃣', '7': '7️⃣', '8': '8️⃣',
    '9': '9️⃣', '!': '❗', '?': '❓', ' ': '  '
};

export const data = new SlashCommandBuilder()
    .setName('emojify')
    .setDescription('Convert text to emojis')
    .addStringOption(option =>
        option.setName('text').setDescription('Text to convert').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = interaction.options.getString('text', true).toLowerCase();
    let emojified = '';

    for (const char of text) {
        emojified += emojiMap[char] || char;
    }

    await interaction.reply(emojified || '❌ Could not emojify text');
}