import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

const morseCode: Record<string, string> = {
    'a': '.-', 'b': '-...', 'c': '-.-.', 'd': '-..', 'e': '.',
    'f': '..-.', 'g': '--.', 'h': '....', 'i': '..', 'j': '.---',
    'k': '-.-', 'l': '.-..', 'm': '--', 'n': '-.', 'o': '---',
    'p': '.--.', 'q': '--.-', 'r': '.-.', 's': '...', 't': '-',
    'u': '..-', 'v': '...-', 'w': '.--', 'x': '-..-', 'y': '-.--',
    'z': '--..', '0': '-----', '1': '.----', '2': '..---', '3': '...--',
    '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..',
    '9': '----.', '.': '.-.-.-', ',': '--..--', '?': '..--..',
    '!': '-.-.--', ' ': '/'
};

export const data = new SlashCommandBuilder()
    .setName('morse')
    .setDescription('Convert text to Morse code')
    .addStringOption(option =>
        option.setName('text').setDescription('Text to convert').setRequired(true)
    )
    .addBooleanOption(option =>
        option.setName('decode')
            .setDescription('Decode Morse to text')
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const text = interaction.options.getString('text', true).toLowerCase();
    const decode = interaction.options.getBoolean('decode') || false;

    if (decode) {
        // Decode Morse to text
        const reverseMorse: Record<string, string> = {};
        Object.entries(morseCode).forEach(([key, value]) => {
            reverseMorse[value] = key;
        });

        const words = text.split(' / ');
        const decoded = words.map(word => 
            word.split(' ').map(code => reverseMorse[code] || '?').join('')
        ).join(' ');

        await interaction.reply(`📡 **Decoded:** ${decoded}`);
    } else {
        // Encode text to Morse
        const encoded = text.split('').map(char => 
            morseCode[char] || char
        ).join(' ');

        await interaction.reply(`📡 **Morse Code:**\n\`${encoded}\``);
    }
}