import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('poll')
    .setDescription('Create a poll')
    .addStringOption(option =>
        option.setName('question').setDescription('Poll question').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('option1').setDescription('Option 1').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('option2').setDescription('Option 2').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('option3').setDescription('Option 3').setRequired(false)
    )
    .addStringOption(option =>
        option.setName('option4').setDescription('Option 4').setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const question = interaction.options.getString('question', true);
    const options = [
        interaction.options.getString('option1', true),
        interaction.options.getString('option2', true)
    ];
    
    const opt3 = interaction.options.getString('option3');
    if (opt3) options.push(opt3);
    
    const opt4 = interaction.options.getString('option4');
    if (opt4) options.push(opt4);

    const emojis = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
    
    const description = options.map((opt, i) => `${emojis[i]} ${opt}`).join('\n\n');
    
    const embed = new EmbedBuilder()
        .setTitle('📊 ' + question)
        .setDescription(description)
        .setColor(0x5865F2)
        .setFooter({ text: `Poll by ${interaction.user.tag}` })
        .setTimestamp();

    const poll = await interaction.reply({ embeds: [embed], fetchReply: true });
    
    for (let i = 0; i < options.length; i++) {
        await poll.react(emojis[i]);
    }
}