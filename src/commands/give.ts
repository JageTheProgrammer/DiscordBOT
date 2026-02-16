import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags } from 'discord.js';

const balances = new Map<string, number>();

export const data = new SlashCommandBuilder()
    .setName('give')
    .setDescription('Give coins to another user')
    .addUserOption(option =>
        option.setName('user').setDescription('User to give to').setRequired(true)
    )
    .addIntegerOption(option =>
        option.setName('amount')
            .setDescription('Amount to give')
            .setMinValue(1)
            .setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const target = interaction.options.getUser('user', true);
    const amount = interaction.options.getInteger('amount', true);
    
    if (target.id === interaction.user.id) {
        return interaction.reply({ content: '❌ You cannot give coins to yourself!', flags: MessageFlags.Ephemeral });
    }

    const senderBalance = balances.get(interaction.user.id) || 100;
    
    if (senderBalance < amount) {
        return interaction.reply({ content: '❌ Insufficient funds!', flags: MessageFlags.Ephemeral });
    }

    const targetBalance = balances.get(target.id) || 100;
    
    balances.set(interaction.user.id, senderBalance - amount);
    balances.set(target.id, targetBalance + amount);

    await interaction.reply(`✅ You gave **${amount}** coins to ${target.username}!`);
}