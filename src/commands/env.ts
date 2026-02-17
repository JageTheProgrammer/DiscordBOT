import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('env')
    .setDescription('View environment variables (owner only)')
    .addStringOption(option =>
        option.setName('variable')
            .setDescription('Specific variable to view')
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    
    if (interaction.user.id !== process.env.OWNER_ID) {
        return interaction.reply({ 
            content: '❌ Only the bot owner can use this command.', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const specificVar = interaction.options.getString('variable');
    
    const embed = new EmbedBuilder()
        .setTitle('🔧 Environment Variables')
        .setColor(0x5865F2)
        .setFooter({ text: `Requested by ${interaction.user.tag}` })
        .setTimestamp();

    if (specificVar) {
        const value = process.env[specificVar];
        embed.addFields({
            name: specificVar,
            value: value ? `\`${value.substring(0, 50)}${value.length > 50 ? '...' : ''}\`` : '❌ Not set',
            inline: false
        });
    } else {
        const safeVars = [
            'NODE_ENV',
            'CLIENT_ID',
            'GUILD_ID',
            'OWNER_ID'
        ];
        
        const vars = safeVars.map(name => ({
            name,
            value: process.env[name] ? '✅ Set' : '❌ Not set',
            inline: true
        }));
        
        embed.addFields(vars);
        embed.addFields({
            name: '📝 Note',
            value: 'Sensitive variables are hidden for security.',
            inline: false
        });
    }

    await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
}