import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('avatarhistory')
    .setDescription("Get a user's avatar history (mock)")
    .addUserOption(option =>
        option.setName('target').setDescription('The user').setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const target = interaction.options.getUser('target') || interaction.user;

    const embed = new EmbedBuilder()
        .setTitle(`📸 Avatar History - ${target.tag}`)
        .setDescription('This feature requires avatar caching. Here\'s the current avatar:')
        .setImage(target.displayAvatarURL({ size: 1024 }))
        .setColor(0x5865F2)
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
}