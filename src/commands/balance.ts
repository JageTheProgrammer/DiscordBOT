import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';

// Simple in-memory storage (use database in production)
const balances = new Map<string, number>();

export const data = new SlashCommandBuilder()
    .setName('balance')
    .setDescription('Check your balance')
    .addUserOption(option =>
        option.setName('target').setDescription('User to check').setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const target = interaction.options.getUser('target') || interaction.user;
    
    if (!balances.has(target.id)) {
        balances.set(target.id, 100); // Starting balance
    }
    
    const balance = balances.get(target.id) || 0;

    const embed = new EmbedBuilder()
        .setTitle(`💰 Balance - ${target.username}`)
        .setDescription(`**${balance}** coins`)
        .setColor(0x5865F2)
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
}