import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('color')
    .setDescription('Get information about a color')
    .addStringOption(option =>
        option.setName('color').setDescription('Hex color code (e.g., #FF0000)').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    let color = interaction.options.getString('color', true);
    if (!color.startsWith('#')) color = '#' + color;
    
    // Validate hex
    if (!/^#[0-9A-F]{6}$/i.test(color)) {
        return interaction.reply('❌ Invalid hex color code! Use format: #FF0000');
    }

    const embed = new EmbedBuilder()
        .setTitle('🎨 Color Info')
        .setDescription(`**Hex:** ${color}`)
        .setColor(parseInt(color.slice(1), 16))
        .addFields(
            { name: 'RGB', value: hexToRgb(color), inline: true },
            { name: 'Integer', value: parseInt(color.slice(1), 16).toString(), inline: true }
        )
        .setFooter({ text: `Requested by ${interaction.user.tag}` });

    await interaction.reply({ embeds: [embed] });
}

function hexToRgb(hex: string): string {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${r}, ${g}, ${b})`;
}