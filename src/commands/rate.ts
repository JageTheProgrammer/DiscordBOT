import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('rate')
    .setDescription('Rate something')
    .addStringOption(option =>
        option.setName('thing').setDescription('Thing to rate').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const thing = interaction.options.getString('thing', true);
    const rating = Math.floor(Math.random() * 11);
    
    const emojis = ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
    
    await interaction.reply(`I rate **${thing}** ${emojis[rating]}/10`);
}