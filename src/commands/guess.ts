import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, Message, TextChannel, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('guess')
    .setDescription('Start a number guessing game')
    .addIntegerOption(option =>
        option.setName('max')
            .setDescription('Maximum number (default: 100)')
            .setMinValue(10)
            .setMaxValue(1000)
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.channel || !interaction.channel.isTextBased()) {
        return interaction.reply({ content: '❌ This command can only be used in text channels.', flags: MessageFlags.Ephemeral });
    }

    const max = interaction.options.getInteger('max') || 100;
    const number = Math.floor(Math.random() * max) + 1;
    
    await interaction.reply(`🎮 **Number Guessing Game Started!**\nGuess a number between 1 and ${max}. You have 3 tries!`);

    const channel = interaction.channel as TextChannel;
    const filter = (m: Message) => m.author.id === interaction.user.id;
    let tries = 0;
    const maxTries = 3;

    const collector = channel.createMessageCollector({ filter, time: 30000 });

    collector.on('collect', async (msg: Message) => {
        const guess = parseInt(msg.content);
        tries++;
        
        if (isNaN(guess)) {
            await msg.reply('❌ Please enter a valid number!');
            return;
        }
        
        if (guess === number) {
            await msg.reply(`🎉 Correct! The number was ${number}! You got it in ${tries} ${tries === 1 ? 'try' : 'tries'}!`);
            collector.stop();
        } else if (tries >= maxTries) {
            await msg.reply(`😢 Game over! The number was ${number}.`);
            collector.stop();
        } else if (guess < number) {
            await msg.reply(`📈 Too low! ${maxTries - tries} ${maxTries - tries === 1 ? 'try' : 'tries'} left.`);
        } else {
            await msg.reply(`📉 Too high! ${maxTries - tries} ${maxTries - tries === 1 ? 'try' : 'tries'} left.`);
        }
    });

    collector.on('end', (_: any, reason: string) => {
        if (reason === 'time') {
            interaction.followUp('⏰ Time\'s up! Game ended.');
        }
    });
}