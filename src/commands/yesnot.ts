import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('yesno')
    .setDescription('Get a random yes/no answer with GIF')
    .addStringOption(option =>
        option.setName('question').setDescription('Your question').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const question = interaction.options.getString('question', true);
    
    try {
        const response = await fetch('https://yesno.wtf/api');
        const data: any = await response.json();

        const embed = new EmbedBuilder()
            .setTitle('🤔 ' + question)
            .setDescription(`**Answer:** ${data.answer.toUpperCase()}`)
            .setImage(data.image)
            .setColor(data.answer === 'yes' ? 0x00ff00 : 0xff0000)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    } catch {
        const answer = Math.random() > 0.5 ? 'Yes' : 'No';
        await interaction.reply(`🤔 **${question}**\n\n**Answer:** ${answer}`);
    }
}