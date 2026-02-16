import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, Message, TextChannel, MessageFlags } from 'discord.js';

const questions = [
    { q: "What is the capital of France?", a: "Paris" },
    { q: "What is 2+2?", a: "4" },
    { q: "What color is the sky on a clear day?", a: "Blue" },
    { q: "Who painted the Mona Lisa?", a: "Leonardo da Vinci" },
    { q: "What planet is known as the Red Planet?", a: "Mars" },
    { q: "What is the largest ocean on Earth?", a: "Pacific" },
    { q: "Who wrote Romeo and Juliet?", a: "Shakespeare" },
    { q: "What is the smallest prime number?", a: "2" },
    { q: "What is the chemical symbol for water?", a: "H2O" },
    { q: "How many continents are there?", a: "7" }
];

export const data = new SlashCommandBuilder()
    .setName('trivia')
    .setDescription('Test your knowledge!');

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.channel || !interaction.channel.isTextBased()) {
        return interaction.reply({ content: '❌ This command can only be used in text channels.', flags: MessageFlags.Ephemeral });
    }

    const question = questions[Math.floor(Math.random() * questions.length)];
    
    await interaction.reply(`📚 **Trivia:** ${question.q}\nYou have 15 seconds to answer!`);

    const channel = interaction.channel as TextChannel;
    const filter = (m: Message) => m.author.id === interaction.user.id;
    const collector = channel.createMessageCollector({ filter, time: 15000, max: 1 });

    collector.on('collect', async (msg: Message) => {
        if (msg.content.toLowerCase() === question.a.toLowerCase()) {
            await msg.reply('✅ Correct! Well done! 🎉');
        } else {
            await msg.reply(`❌ Sorry, the correct answer was: **${question.a}**`);
        }
    });

    collector.on('end', (collected: any) => {
        if (collected.size === 0) {
            interaction.followUp(`⏰ Time's up! The answer was: **${question.a}**`);
        }
    });
}