import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('github')
    .setDescription('Get GitHub user info')
    .addStringOption(option =>
        option.setName('username').setDescription('GitHub username').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const username = interaction.options.getString('username', true);
    await interaction.deferReply();

    try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (!response.ok) throw new Error();
        
        const data: any = await response.json();

        const embed = new EmbedBuilder()
            .setTitle(`🐙 ${data.login}`)
            .setURL(data.html_url)
            .setThumbnail(data.avatar_url)
            .setDescription(data.bio || 'No bio')
            .addFields(
                { name: '📛 Name', value: data.name || 'N/A', inline: true },
                { name: '👥 Followers', value: data.followers?.toString() || '0', inline: true },
                { name: '👤 Following', value: data.following?.toString() || '0', inline: true },
                { name: '📚 Repos', value: data.public_repos?.toString() || '0', inline: true },
                { name: '📅 Joined', value: data.created_at ? `<t:${Math.floor(new Date(data.created_at).getTime() / 1000)}:R>` : 'N/A', inline: true }
            )
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ GitHub user not found.');
    }
}