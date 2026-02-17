import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('markdown')
    .setDescription('Generate formatted text')
    .addStringOption(option =>
        option.setName('style')
            .setDescription('Markdown style')
            .addChoices(
                { name: 'Bold', value: 'bold' },
                { name: 'Italic', value: 'italic' },
                { name: 'Underline', value: 'underline' },
                { name: 'Strikethrough', value: 'strikethrough' },
                { name: 'Code', value: 'code' },
                { name: 'Code Block', value: 'codeblock' },
                { name: 'Quote', value: 'quote' },
                { name: 'Spoiler', value: 'spoiler' }
            )
            .setRequired(true)
    )
    .addStringOption(option =>
        option.setName('text').setDescription('Text to format').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('language')
            .setDescription('Language for code block')
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const style = interaction.options.getString('style', true);
    const text = interaction.options.getString('text', true);
    const language = interaction.options.getString('language') || '';

    let formatted = '';

    switch (style) {
        case 'bold':
            formatted = `**${text}**`;
            break;
        case 'italic':
            formatted = `*${text}*`;
            break;
        case 'underline':
            formatted = `__${text}__`;
            break;
        case 'strikethrough':
            formatted = `~~${text}~~`;
            break;
        case 'code':
            formatted = `\`${text}\``;
            break;
        case 'codeblock':
            formatted = `\`\`\`${language}\n${text}\n\`\`\``;
            break;
        case 'quote':
            formatted = `> ${text}`;
            break;
        case 'spoiler':
            formatted = `||${text}||`;
            break;
    }

    await interaction.reply({ 
        content: formatted,
        flags: MessageFlags.Ephemeral 
    });
}