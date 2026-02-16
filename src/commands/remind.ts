import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('remind')
    .setDescription('Set a reminder')
    .addIntegerOption(option =>
        option.setName('minutes').setDescription('Minutes from now').setRequired(true).setMinValue(1)
    )
    .addStringOption(option =>
        option.setName('message').setDescription('Reminder message').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const minutes = interaction.options.getInteger('minutes', true);
    const message = interaction.options.getString('message', true);
    const ms = minutes * 60 * 1000;

    await interaction.reply({ 
        content: `✅ I'll remind you about "${message}" in ${minutes} minute(s)!`, 
        flags: MessageFlags.Ephemeral 
    });

    setTimeout(async () => {
        try {
            await interaction.user.send(`⏰ **Reminder:** ${message}`);
        } catch {
            // Can't DM user
        }
    }, ms);
}