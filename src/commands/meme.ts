import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('meme')
    .setDescription('Get a random meme');

export async function execute(interaction: CommandInteraction) {
    await interaction.deferReply();

    try {
        const res = await fetch('https://www.reddit.com/r/memes/hot.json?limit=50', {
            headers: {
                'User-Agent': 'DiscordBot/1.0'
            }
        });

        const json: any = await res.json();

        const posts = json.data.children
            .map((p: any) => p.data)
            .filter((post: any) =>
                !post.over_18 &&                 // no NSFW
                !post.is_video &&                // no videos
                post.url &&                      // must have URL
                (post.url.endsWith('.jpg') ||
                 post.url.endsWith('.png') ||
                 post.url.endsWith('.jpeg') ||
                 post.url.endsWith('.gif'))
            );

        if (!posts.length) {
            return interaction.editReply('❌ No memes found.');
        }

        const meme = posts[Math.floor(Math.random() * posts.length)];

        const embed = new EmbedBuilder()
            .setTitle(meme.title)
            .setURL(`https://reddit.com${meme.permalink}`)
            .setImage(meme.url)
            .setColor(0x5865F2)
            .setFooter({
                text: `👍 ${meme.ups} | Requested by ${interaction.user.tag}`
            })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });

    } catch (error) {
        console.error(error);
        await interaction.editReply('❌ Failed to fetch meme.');
    }
}
