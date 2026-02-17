import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, Message, TextChannel } from 'discord.js';

const words = [
    'javascript', 'python', 'discord', 'developer', 'programming',
    'computer', 'algorithm', 'database', 'network', 'server',
    'hangman', 'gaming', 'bot', 'command', 'function'
];

export const data = new SlashCommandBuilder()
    .setName('hangman')
    .setDescription('Play Hangman!');

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.channel || !interaction.channel.isTextBased()) {
        return interaction.reply('❌ This command can only be used in text channels.');
    }

    const word = words[Math.floor(Math.random() * words.length)].toLowerCase();
    const guessedLetters = new Set();
    let remainingGuesses = 6;
    let gameActive = true;

    const displayWord = () => {
        return word.split('').map(letter => 
            guessedLetters.has(letter) ? letter : '⬜'
        ).join(' ');
    };

    await interaction.reply(`🎮 **Hangman Game Started!**\n\nWord: ${displayWord()}\nGuesses left: ${remainingGuesses}\n\nGuess a letter!`);

    const channel = interaction.channel as TextChannel;
    const filter = (m: Message) => m.author.id === interaction.user.id && m.content.length === 1 && /[a-z]/i.test(m.content);
    const collector = channel.createMessageCollector({ filter, time: 60000 });

    collector.on('collect', async (msg: Message) => {
        if (!gameActive) return;
        
        const guess = msg.content.toLowerCase();
        
        if (guessedLetters.has(guess)) {
            await msg.reply('❌ You already guessed that letter!');
            return;
        }
        
        guessedLetters.add(guess);
        
        if (word.includes(guess)) {
            const currentDisplay = displayWord();
            if (!currentDisplay.includes('⬜')) {
                await msg.reply(`🎉 **You win!** The word was **${word}**!`);
                gameActive = false;
                collector.stop();
            } else {
                await msg.reply(`✅ Good guess!\nWord: ${currentDisplay}\nGuesses left: ${remainingGuesses}`);
            }
        } else {
            remainingGuesses--;
            if (remainingGuesses === 0) {
                await msg.reply(`💀 **Game Over!** The word was **${word}**!`);
                gameActive = false;
                collector.stop();
            } else {
                await msg.reply(`❌ Wrong guess!\nWord: ${displayWord()}\nGuesses left: ${remainingGuesses}`);
            }
        }
    });

    collector.on('end', () => {
        if (gameActive) {
            channel.send('⏰ Time\'s up! Game ended.');
        }
    });
}