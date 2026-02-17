import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags } from 'discord.js';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export const data = new SlashCommandBuilder()
    .setName('exec')
    .setDescription('Execute shell commands (owner only)')
    .addStringOption(option =>
        option.setName('command')
            .setDescription('Command to execute')
            .setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    
    if (interaction.user.id !== process.env.OWNER_ID) {
        return interaction.reply({ 
            content: '❌ Only the bot owner can use this command.', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const command = interaction.options.getString('command', true);
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    try {
        const { stdout, stderr } = await execAsync(command);
        
        let output = '';
        if (stdout) output += `📤 **stdout:**\n\`\`\`bash\n${stdout.slice(0, 1500)}\n\`\`\``;
        if (stderr) output += `\n❌ **stderr:**\n\`\`\`bash\n${stderr.slice(0, 1500)}\n\`\`\``;
        
        if (!output) output = '✅ Command executed with no output.';
        
        await interaction.editReply(`💻 **Command:** \`${command}\`\n${output}`);
    } catch (error: any) {
        await interaction.editReply(`❌ **Error:**\n\`\`\`bash\n${error.message}\n\`\`\``);
    }
}