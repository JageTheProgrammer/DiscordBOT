import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, Message, TextChannel } from 'discord.js';

const questions = {
    general: [
        { q: "What is the capital of France?", a: "Paris" },
        { q: "What is the largest ocean on Earth?", a: "Pacific" },
        { q: "How many continents are there?", a: "7" },
        { q: "What is the smallest country in the world?", a: "Vatican City" },
        { q: "What is the longest river in the world?", a: "Nile" }
    ],
    science: [
        { q: "What is the chemical symbol for water?", a: "H2O" },
        { q: "What planet is known as the Red Planet?", a: "Mars" },
        { q: "What is the hardest natural substance on Earth?", a: "Diamond" },
        { q: "What is the speed of light in km/s?", a: "299792" },
        { q: "What is the largest organ in the human body?", a: "Skin" }
    ],
    history: [
        { q: "Who was the first US president?", a: "George Washington" },
        { q: "In what year did World War II end?", a: "1945" },
        { q: "Who painted the Mona Lisa?", a: "Leonardo da Vinci" },
        { q: "What was the first civilization?", a: "Mesopotamia" },
        { q: "Who discovered America?", a: "Christopher Columbus" }
    ],
    entertainment: [
        { q: "Who played Iron Man in the Marvel movies?", a: "Robert Downey Jr" },
        { q: "What is the highest-grossing film of all time?", a: "Avatar" },
        { q: "Who sang 'Thriller'?", a: "Michael Jackson" },
        { q: "What is the name of Simba's father in The Lion King?", a: "Mufasa" },
        { q: "What is the best-selling video game of all time?", a: "Minecraft" }
    ]
};

export const data = new SlashCommandBuilder()
    .setName('trivia')
    .setDescription('Test your knowledge with trivia!')
    .addStringOption(option =>
        option.setName('category')
            .setDescription('Trivia category')
            .addChoices(
                { name: '🎯 General', value: 'general' },
                { name: '🔬 Science', value: 'science' },
                { name: '📜 History', value: 'history' },
                { name: '🎬 Entertainment', value: 'entertainment' },
                { name: '🎲 Random', value: 'random' }
            )
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.channel || !interaction.channel.isTextBased()) {
        return interaction.reply('❌ This command can only be used in text channels.');
    }

    let category = interaction.options.getString('category') || 'random';
    
    if (category === 'random') {
        const categories = Object.keys(questions);
        category = categories[Math.floor(Math.random() * categories.length)];
    }
    
    const categoryQuestions = questions[category as keyof typeof questions];
    const question = categoryQuestions[Math.floor(Math.random() * categoryQuestions.length)];
    
    const categoryNames = {
        general: '🎯 General',
        science: '🔬 Science',
        history: '📜 History',
        entertainment: '🎬 Entertainment'
    };
    
    await interaction.reply(`📚 **${categoryNames[category as keyof typeof categoryNames]} Trivia**\n\n**Question:** ${question.q}\n\nYou have 20 seconds to answer!`);

    const channel = interaction.channel as TextChannel;
    const filter = (m: Message) => m.author.id === interaction.user.id;
    const collector = channel.createMessageCollector({ filter, time: 20000, max: 1 });

    collector.on('collect', async (msg: Message) => {
        const isCorrect = msg.content.toLowerCase() === question.a.toLowerCase();
        
        if (isCorrect) {
            await msg.reply('✅ **Correct!** Well done! 🎉');
        } else {
            await msg.reply(`❌ **Incorrect!** The correct answer was: **${question.a}**`);
        }
    });

    collector.on('end', (collected) => {
        if (collected.size === 0) {
            interaction.followUp(`⏰ Time's up! The answer was: **${question.a}**`);
        }
    });
}