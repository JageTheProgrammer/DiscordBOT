import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

const compliments = [
    "You're amazing just the way you are!",
    "Your smile lights up the room.",
    "You're a true gift to the people in your life.",
    "You're even better than a unicorn because you're real.",
    "You're one of the strongest people I know.",
    "Your creativity is inspiring.",
    "You make the world a better place.",
    "You're a great listener.",
    "Your kindness is a gift to everyone around you.",
    "You're capable of amazing things."
];

export const data = new SlashCommandBuilder()
    .setName('compliment')
    .setDescription('Compliment someone')
    .addUserOption(option =>
        option.setName('target').setDescription('User to compliment').setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const target = interaction.options.getUser('target') || interaction.user;
    const compliment = compliments[Math.floor(Math.random() * compliments.length)];

    await interaction.reply(`${target} ${compliment}`);
}