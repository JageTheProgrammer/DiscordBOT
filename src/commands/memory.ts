import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, Message, TextChannel } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('memory')
    .setDescription('Test your memory!')
    .addStringOption(option =>
        option.setName('difficulty')
            .setDescription('Game difficulty')
            .addChoices(
                { name: 'Easy (3 numbers)', value: 'easy' },
                { name: 'Medium (5 numbers)', value: 'medium' },
                { name: 'Hard (7 numbers)', value: 'hard' }
            )
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.channel || !interaction.channel.isTextBased()) {
        return interaction.reply('❌ This command can only be used in text channels.');
    }

    const difficulty = interaction.options.getString('difficulty') || 'medium';
    
    const lengths = {
        easy: 3,
        medium: 5,
        hard: 7
    };
    
    const length = lengths[difficulty as keyof typeof lengths];
    const numbers = Array.from({ length }, () => Math.floor(Math.random() * 10)).join('');
    
    await interaction.reply(`🧠 **Memory Game (${difficulty})**\n\nMemorize this sequence: **${numbers}**\nYou have 5 seconds!`);

    setTimeout(async () => {
        await interaction.followUp('⏰ **Time\'s up!**\nReply with the sequence you saw:');
        
        const channel = interaction.channel as TextChannel;
        const filter = (m: Message) => m.author.id === interaction.user.id;
        const collector = channel.createMessageCollector({ filter, time: 30000, max: 1 });

        collector.on('collect', async (msg: Message) => {
            if (msg.content === numbers) {
                await msg.reply('✅ **Perfect!** Your memory is amazing! 🎉');
            } else {
                await msg.reply(`❌ **Not quite!** The sequence was **${numbers}**`);
            }
        });

        collector.on('end', (collected) => {
            if (collected.size === 0) {
                channel.send(`⏰ No response. The sequence was **${numbers}**`);
            }
        });
    }, 5000);
}