import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

export const data = new SlashCommandBuilder()
    .setName('weather')
    .setDescription('Get weather information for a city')
    .addStringOption(option =>
        option.setName('city').setDescription('City name').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('units')
            .setDescription('Units')
            .addChoices(
                { name: 'Celsius', value: 'metric' },
                { name: 'Fahrenheit', value: 'imperial' }
            )
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const city = interaction.options.getString('city', true);
    const units = interaction.options.getString('units') || 'metric';
    const apiKey = process.env.WEATHER_API_KEY;

    if (!apiKey) {
        return interaction.reply('❌ Weather API key not configured.');
    }

    await interaction.deferReply();

    try {
        const response = await fetch(
            `http://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=${units}`
        );
        
        if (!response.ok) {
            return interaction.editReply('❌ City not found or API error.');
        }

        const data: any = await response.json();
        
        const tempUnit = units === 'metric' ? '°C' : '°F';
        const speedUnit = units === 'metric' ? 'm/s' : 'mph';

        const embed = new EmbedBuilder()
            .setTitle(`🌤️ Weather in ${data.name}, ${data.sys.country}`)
            .setDescription(data.weather[0].description)
            .setThumbnail(`http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`)
            .setColor(0x5865F2)
            .addFields(
                { name: '🌡️ Temperature', value: `${data.main.temp}${tempUnit}`, inline: true },
                { name: '🤔 Feels like', value: `${data.main.feels_like}${tempUnit}`, inline: true },
                { name: '📊 Min/Max', value: `${data.main.temp_min}${tempUnit} / ${data.main.temp_max}${tempUnit}`, inline: true },
                { name: '💧 Humidity', value: `${data.main.humidity}%`, inline: true },
                { name: '🌬️ Wind', value: `${data.wind.speed} ${speedUnit}`, inline: true },
                { name: '☁️ Clouds', value: `${data.clouds.all}%`, inline: true },
                { name: '📏 Pressure', value: `${data.main.pressure} hPa`, inline: true },
                { name: '👁️ Visibility', value: `${(data.visibility / 1000).toFixed(1)} km`, inline: true },
                { name: '🌅 Sunrise/Sunset', value: `<t:${data.sys.sunrise}:t> / <t:${data.sys.sunset}:t>`, inline: true }
            )
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    } catch (error) {
        console.error('Weather error:', error);
        await interaction.editReply('❌ Failed to fetch weather data.');
    }
}