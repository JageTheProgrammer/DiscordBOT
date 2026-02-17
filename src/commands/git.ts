import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags } from 'discord.js';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export const data = new SlashCommandBuilder()
    .setName('git')
    .setDescription('Git operations (owner only)')
    .addStringOption(option =>
        option.setName('action')
            .setDescription('Git action')
            .addChoices(
                { name: 'Status', value: 'status' },
                { name: 'Pull', value: 'pull' },
                { name: 'Push', value: 'push' },
                { name: 'Commit', value: 'commit' },
                { name: 'Log', value: 'log' },
                { name: 'Branch', value: 'branch' }
            )
            .setRequired(true)
    )
    .addStringOption(option =>
        option.setName('message')
            .setDescription('Commit message (for commit action)')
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
    const message = interaction.options.getString('message');
    
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    try {
        let command = '';
        let description = '';
        
        switch (action) {
            case 'status':
                command = 'git status';
                description = '📊 Git Status';
                break;
            case 'pull':
                command = 'git pull';
                description = '⬇️ Git Pull';
                break;
            case 'push':
                command = 'git push';
                description = '⬆️ Git Push';
                break;
            case 'commit':
                if (!message) {
                    return interaction.editReply('❌ Commit message required for commit action.');
                }
                command = `git add . && git commit -m "${message.replace(/"/g, '\\"')}"`;
                description = '📝 Git Commit';
                break;
            case 'log':
                command = 'git log --oneline -10';
                description = '📋 Recent Commits';
                break;
            case 'branch':
                command = 'git branch';
                description = '🌿 Git Branches';
                break;
        }
        
        const { stdout, stderr } = await execAsync(command);
        
        const embed = new EmbedBuilder()
            .setTitle(description)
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
        await interaction.editReply(`❌ **Git Error:**\n\`\`\`bash\n${error.message}\n\`\`\``);
    }
}