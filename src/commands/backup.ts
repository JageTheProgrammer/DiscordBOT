import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags } from 'discord.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const data = new SlashCommandBuilder()
    .setName('backup')
    .setDescription('Create bot backup (owner only)')
    .addStringOption(option =>
        option.setName('type')
            .setDescription('Backup type')
            .addChoices(
                { name: 'Full', value: 'full' },
                { name: 'Code only', value: 'code' },
                { name: 'Database', value: 'db' },
                { name: 'Config', value: 'config' }
            )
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

    const type = interaction.options.getString('type', true);
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    try {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const backupDir = path.join(__dirname, '../../backups');
        
        if (!fs.existsSync(backupDir)) {
            fs.mkdirSync(backupDir, { recursive: true });
        }
        
        let filename = '';
        let command = '';
        
        switch (type) {
            case 'full':
                filename = `full-backup-${timestamp}.tar.gz`;
                command = `tar -czf "${path.join(backupDir, filename)}" --exclude=node_modules --exclude=.git --exclude=backups .`;
                break;
            case 'code':
                filename = `code-backup-${timestamp}.tar.gz`;
                command = `tar -czf "${path.join(backupDir, filename)}" src/ package.json tsconfig.json`;
                break;
            case 'db':
                filename = `db-backup-${timestamp}.json`;
                // This is a mock - implement your actual DB backup logic
                const mockData = { backup: true, timestamp };
                fs.writeFileSync(path.join(backupDir, filename), JSON.stringify(mockData, null, 2));
                command = 'echo "Database backup created"';
                break;
            case 'config':
                filename = `config-backup-${timestamp}.env`;
                if (fs.existsSync('.env')) {
                    fs.copyFileSync('.env', path.join(backupDir, filename));
                }
                command = 'echo "Config backup created"';
                break;
        }
        
        if (command && !command.startsWith('echo')) {
            await execAsync(command);
        }
        
        // Get file size
        const stats = fs.statSync(path.join(backupDir, filename));
        const fileSize = (stats.size / 1024 / 1024).toFixed(2);
        
        await interaction.editReply(
            `✅ **Backup Created!**\n` +
            `📁 File: \`${filename}\`\n` +
            `📦 Size: ${fileSize} MB\n` +
            `📍 Location: \`${backupDir}\``
        );
    } catch (error: any) {
        await interaction.editReply(`❌ Backup failed: \`${error.message}\``);
    }
}