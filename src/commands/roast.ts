import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags } from 'discord.js';

const roasts = [
    "You're not stupid; you just have bad luck thinking.",
    "You're proof that evolution can go in reverse.",
    "I'd agree with you, but then we'd both be wrong.",
    "You bring everyone so much joy when you leave the room.",
    "I'd explain it to you, but I left my crayons at home.",
    "You're not the dumbest person on earth, but you better hope they don't die.",
    "Somewhere a village is missing its idiot.",
    "You're like a cloud. When you disappear, it's a beautiful day.",
    "Your brain is like a browser - 10 tabs open and all of them are frozen.",
    "I've seen salads more intimidating than you."
];

export const data = new SlashCommandBuilder()
    .setName('roast')
    .setDescription('Roast someone')
    .addUserOption(option =>
        option.setName('target').setDescription('User to roast').setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const target = interaction.options.getUser('target');
    const roast = roasts[Math.floor(Math.random() * roasts.length)];
    
    if (target) {
        await interaction.reply(`${target} ${roast}`);
    } else {
        await interaction.reply({ content: roast, flags: MessageFlags.Ephemeral });
    }
}