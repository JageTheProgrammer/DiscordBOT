import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags, REST, Routes } from 'discord.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const data = new SlashCommandBuilder()
    .setName('deploy')
    .setDescription('Deploy commands to guilds (owner only)')
    .addStringOption(option =>
        option.setName('target')
            .setDescription('Deployment target')
            .addChoices(
                { name: 'Current Guild', value: 'current' },
                { name: 'All Guilds', value: 'all' },
                { name: 'Global', value: 'global' }
            )
            .setRequired(true)
    )
    .addStringOption(option =>
        option.setName('guild_id')
            .setDescription('Specific guild ID (for custom)')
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

    const target = interaction.options.getString('target', true);
    const customGuildId = interaction.options.getString('guild_id');
    
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    try {
        const commandsPath = path.join(__dirname, 'commands');
        const commandFiles = fs.readdirSync(commandsPath).filter(f => f.endsWith('.js'));
        const commands = [];
        
        for (const file of commandFiles) {
            const { data } = await import(`./commands/${file}`);
            if (data) {
                commands.push(data.toJSON());
            }
        }
        
        const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN!);
        let deployedTo = '';
        
        switch (target) {
            case 'current':
                if (!interaction.guildId) {
                    return interaction.editReply('❌ Not in a guild.');
                }
                await rest.put(
                    Routes.applicationGuildCommands(process.env.CLIENT_ID!, interaction.guildId),
                    { body: commands }
                );
                deployedTo = `current guild (${interaction.guildId})`;
                break;
                
            case 'all':
                const guilds = interaction.client.guilds.cache;
                let successCount = 0;
                let failCount = 0;
                
                for (const [id, guild] of guilds) {
                    try {
                        await rest.put(
                            Routes.applicationGuildCommands(process.env.CLIENT_ID!, id),
                            { body: commands }
                        );
                        successCount++;
                    } catch {
                        failCount++;
                    }
                    await new Promise(resolve => setTimeout(resolve, 1000));
                }
                
                await interaction.editReply(`✅ Deployed to ${successCount} guilds, failed: ${failCount}`);
                return;
                
            case 'global':
                await rest.put(
                    Routes.applicationCommands(process.env.CLIENT_ID!),
                    { body: commands }
                );
                deployedTo = 'global (may take up to 1 hour)';
                break;
        }
        
        await interaction.editReply(`✅ Successfully deployed ${commands.length} commands to ${deployedTo}!`);
    } catch (error) {
        console.error(error);
        await interaction.editReply(`❌ Deployment failed: \`${error}\``);
    }
}