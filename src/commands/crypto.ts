import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('crypto')
    .setDescription('Get cryptocurrency price')
    .addStringOption(option =>
        option.setName('coin')
            .setDescription('Cryptocurrency symbol')
            .setRequired(true)
            .addChoices(
                { name: 'Bitcoin (BTC)', value: 'bitcoin' },
                { name: 'Ethereum (ETH)', value: 'ethereum' },
                { name: 'Dogecoin (DOGE)', value: 'dogecoin' },
                { name: 'Litecoin (LTC)', value: 'litecoin' },
                { name: 'Solana (SOL)', value: 'solana' }
            )
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const coin = interaction.options.getString('coin', true);
    await interaction.deferReply();

    try {
        const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=usd&include_24hr_change=true`);
        const data: any = await response.json();
        
        const price = data[coin]?.usd || 0;
        const change = data[coin]?.usd_24h_change || 0;
        const changeEmoji = change >= 0 ? '📈' : '📉';

        const embed = new EmbedBuilder()
            .setTitle(`${coin.toUpperCase()} Price`)
            .setDescription(`**$${price.toLocaleString()}** ${changeEmoji} (${change.toFixed(2)}%)`)
            .setColor(change >= 0 ? 0x00ff00 : 0xff0000)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch {
        await interaction.editReply('❌ Failed to fetch crypto price.');
    }
}