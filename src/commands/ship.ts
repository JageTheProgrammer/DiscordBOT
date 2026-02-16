import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('ship')
    .setDescription('Ship two users together')
    .addUserOption(option =>
        option.setName('user1').setDescription('First user').setRequired(true)
    )
    .addUserOption(option =>
        option.setName('user2').setDescription('Second user').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const user1 = interaction.options.getUser('user1', true);
    const user2 = interaction.options.getUser('user2', true);
    
    const compatibility = Math.floor(Math.random() * 101);
    
    let emoji = '💔';
    if (compatibility >= 80) emoji = '❤️';
    else if (compatibility >= 60) emoji = '💖';
    else if (compatibility >= 40) emoji = '💕';
    else if (compatibility >= 20) emoji = '💔';
    
    const shipName = `${user1.username.slice(0, user1.username.length / 2)}${user2.username.slice(user2.username.length / 2)}`;

    const embed = new EmbedBuilder()
        .setTitle(`${emoji} Ship Generator`)
        .setDescription(`**${user1.username}** x **${user2.username}**`)
        .addFields(
            { name: '💞 Ship Name', value: shipName, inline: true },
            { name: '💘 Compatibility', value: `${compatibility}%`, inline: true },
            { name: '📊 Rating', value: '█'.repeat(Math.floor(compatibility / 10)) + '░'.repeat(10 - Math.floor(compatibility / 10)), inline: false }
        )
        .setColor(compatibility >= 50 ? 0xff69b4 : 0x808080)
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    await interaction.reply({ embeds: [embed] });
}