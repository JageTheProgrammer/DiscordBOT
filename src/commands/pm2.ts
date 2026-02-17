import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags } from 'discord.js';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export const data = new SlashCommandBuilder()
    .setName('pm2')
    .setDescription('PM2 process management (owner only)')
    .addStringOption(option =>
        option.setName('action')
            .setDescription('PM2 action')
            .addChoices(
                { name: 'Status', value: 'status' },
                { name: 'List', value: 'list' },
                { name: 'Logs', value: 'logs' },
                { name: 'Monitor', value: 'monitor' },
                { name: 'Restart', value: 'restart' },
                { name: 'Stop', value: 'stop' },
                { name: 'Start', value: 'start' }
            )
            .setRequired(true)
    )
    .addStringOption(option =>
        option.setName('process')
            .setDescription('Process name (for specific actions)')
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

    const action = interaction.options.getString('action', true);
    const processName = interaction.options.getString('process') || 'lumobot';
    
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    try {
        let command = `pm2 ${action}`;
        if (action === 'logs') {
            command = `pm2 logs ${processName} --lines 20`;
        } else if (['restart', 'stop', 'start', 'monitor'].includes(action)) {
            command = `pm2 ${action} ${processName}`;
        }
        
        const { stdout, stderr } = await execAsync(command);
        
        const embed = new EmbedBuilder()
            .setTitle(`📊 PM2 ${action.toUpperCase()}`)
            .setColor(0x5865F2)
            .setFooter({ text: `Requested by ${interaction.user.tag}` })
            .setTimestamp();
        
        if (stdout) {
            embed.addFields({ name: '📤 Output', value: `\`\`\`bash\n${stdout.slice(0, 1000)}\n\`\`\`` });
        }
        if (stderr) {
            embed.addFields({ name: '⚠️ Errors', value: `\`\`\`bash\n${stderr.slice(0, 500)}\n\`\`\`` });
        }
        
        await interaction.editReply({ embeds: [embed] });
    } catch (error: any) {
        await interaction.editReply(`❌ PM2 command failed: \`${error.message}\``);
    }
}