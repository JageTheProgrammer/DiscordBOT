import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('calc')
    .setDescription('Simple calculator')
    .addNumberOption(option =>
        option.setName('num1').setDescription('First number').setRequired(true)
    )
    .addStringOption(option =>
        option.setName('operation')
            .setDescription('Operation')
            .setRequired(true)
            .addChoices(
                { name: '➕ Add', value: '+' },
                { name: '➖ Subtract', value: '-' },
                { name: '✖️ Multiply', value: '*' },
                { name: '➗ Divide', value: '/' },
                { name: '🔢 Power', value: '^' }
            )
    )
    .addNumberOption(option =>
        option.setName('num2').setDescription('Second number').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const num1 = interaction.options.getNumber('num1', true);
    const num2 = interaction.options.getNumber('num2', true);
    const op = interaction.options.getString('operation', true);

    let result: number;
    let symbol: string;

    switch (op) {
        case '+':
            result = num1 + num2;
            symbol = '+';
            break;
        case '-':
            result = num1 - num2;
            symbol = '−';
            break;
        case '*':
            result = num1 * num2;
            symbol = '×';
            break;
        case '/':
            if (num2 === 0) return interaction.reply('❌ Cannot divide by zero!');
            result = num1 / num2;
            symbol = '÷';
            break;
        case '^':
            result = Math.pow(num1, num2);
            symbol = '^';
            break;
        default:
            return interaction.reply('❌ Invalid operation');
    }

    const embed = new EmbedBuilder()
        .setTitle('🧮 Calculator')
        .setDescription(`**${num1} ${symbol} ${num2} = ${result}**`)
        .setColor(0x5865F2)
        .setFooter({ text: `Requested by ${interaction.user.tag}` });

    await interaction.reply({ embeds: [embed] });
}