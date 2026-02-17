import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, Message, TextChannel } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('guessthenumber')
    .setDescription('Play Guess the Number game')
    .addStringOption(option =>
        option.setName('difficulty')
            .setDescription('Game difficulty')
            .addChoices(
                { name: 'Easy (1-50)', value: 'easy' },
                { name: 'Medium (1-100)', value: 'medium' },
                { name: 'Hard (1-500)', value: 'hard' },
                { name: 'Expert (1-1000)', value: 'expert' }
            )
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.channel || !interaction.channel.isTextBased()) {
        return interaction.reply('❌ This command can only be used in text channels.');
    }

    const difficulty = interaction.options.getString('difficulty') || 'medium';
    
    const ranges = {
        easy: { max: 50, attempts: 7 },
        medium: { max: 100, attempts: 7 },
        hard: { max: 500, attempts: 9 },
        expert: { max: 1000, attempts: 10 }
    };
    
    const { max, attempts } = ranges[difficulty as keyof typeof ranges];
    const number = Math.floor(Math.random() * max) + 1;
    
    await interaction.reply(`🎮 **Guess the Number Game Started!**\n**Difficulty:** ${difficulty}\n**Range:** 1-${max}\n**Attempts:** ${attempts}\n\nStart guessing!`);

    const channel = interaction.channel as TextChannel;
    const filter = (m: Message) => m.author.id === interaction.user.id;
    let tries = 0;
    let gameActive = true;

    const collector = channel.createMessageCollector({ filter, time: 60000 });

    collector.on('collect', async (msg: Message) => {
        if (!gameActive) return;
        
        const guess = parseInt(msg.content);
        tries++;
        
        if (isNaN(guess)) {
            await msg.reply('❌ Please enter a valid number!');
            return;
        }
        
        if (guess < 1 || guess > max) {
            await msg.reply(`❌ Please guess between 1 and ${max}!`);
            return;
        }
        
        if (guess === number) {
            await msg.reply(`🎉 **Correct!** The number was ${number}! You got it in ${tries} ${tries === 1 ? 'try' : 'tries'}!`);
            gameActive = false;
            collector.stop();
        } else if (tries >= attempts) {
            await msg.reply(`😢 **Game Over!** The number was ${number}. Better luck next time!`);
            gameActive = false;
            collector.stop();
        } else if (guess < number) {
            const remaining = attempts - tries;
            await msg.reply(`📈 **Too low!** ${remaining} ${remaining === 1 ? 'try' : 'tries'} left.`);
        } else {
            const remaining = attempts - tries;
            await msg.reply(`📉 **Too high!** ${remaining} ${remaining === 1 ? 'try' : 'tries'} left.`);
        }
    });

    collector.on('end', () => {
        if (gameActive) {
            channel.send('⏰ Time\'s up! Game ended.');
        }
    });
}