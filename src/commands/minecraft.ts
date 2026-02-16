import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('minecraft')
    .setDescription('Get Minecraft user info')
    .addStringOption(option =>
        option.setName('username').setDescription('Minecraft username').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const username = interaction.options.getString('username', true);
    await interaction.deferReply();

    try {
        // Get UUID
        const uuidResponse = await fetch(`https://api.mojang.com/users/profiles/minecraft/${username}`);
        if (!uuidResponse.ok) throw new Error();
        const uuidData: any = await uuidResponse.json();
        const uuid = uuidData.id;

        // Get skin
        const skinUrl = `https://crafatar.com/avatars/${uuid}?size=512&overlay`;

        const embed = new EmbedBuilder()
            .setTitle(`⛏️ ${uuidData.name}`)
            .setThumbnail(skinUrl)
            .addFields(
                { name: '🆔 UUID', value: uuid, inline: false },
                { name: '📅 Account Created', value: 'N/A (API limited)', inline: true }
            )
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Minecraft user not found.');
    }
}