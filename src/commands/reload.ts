import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags, REST, Routes } from 'discord.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const data = new SlashCommandBuilder()
    .setName('reload')
    .setDescription('Reload commands (owner only)')
    .addStringOption(option =>
        option.setName('command')
            .setDescription('Command to reload (or "all")')
            .setRequired(true)
    )
    .addStringOption(option =>
        option.setName('scope')
            .setDescription('Reload scope')
            .addChoices(
                { name: 'Global', value: 'global' },
                { name: 'Current Guild', value: 'guild' }
            )
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
        return interaction.reply({ content: '❌ This command can only be used in a server.', flags: MessageFlags.Ephemeral });
    }
    
    if (interaction.user.id !== process.env.OWNER_ID) {
        return interaction.reply({ 
            content: '❌ Only the bot owner can use this command.', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const commandName = interaction.options.getString('command', true).toLowerCase();
    const scope = interaction.options.getString('scope') || 'guild';
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    try {
        const commandsPath = path.join(__dirname, 'commands');
        const commandFiles = fs.readdirSync(commandsPath).filter(f => f.endsWith('.ts') || f.endsWith('.js'));

        if (commandName === 'all') {
            // Reload all commands
            const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN!);
            const commands = [];
            
            for (const file of commandFiles) {
                const filePath = path.join(commandsPath, file);
                delete require.cache[require.resolve(filePath)];
                
                const { data } = await import(`./commands/${file}`);
                if (data) {
                    commands.push(data.toJSON());
                }
            }
            
            if (scope === 'global') {
                await rest.put(
                    Routes.applicationCommands(process.env.CLIENT_ID!),
                    { body: commands }
                );
                await interaction.editReply(`✅ Reloaded and deployed **${commands.length}** commands globally!`);
            } else {
                await rest.put(
                    Routes.applicationGuildCommands(process.env.CLIENT_ID!, interaction.guildId!),
                    { body: commands }
                );
                await interaction.editReply(`✅ Reloaded and deployed **${commands.length}** commands to this guild!`);
            }
        } else {
            // Reload single command
            const file = commandFiles.find(f => 
                f.toLowerCase().includes(commandName) || 
                f.toLowerCase().replace('.ts', '').replace('.js', '') === commandName
            );
            
            if (!file) {
                return interaction.editReply(`❌ Command "${commandName}" not found.`);
            }
            
            const filePath = path.join(commandsPath, file);
            delete require.cache[require.resolve(filePath)];
            
            const { data } = await import(`./commands/${file}`);
            
            const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN!);
            
            if (scope === 'global') {
                await rest.post(
                    Routes.applicationCommands(process.env.CLIENT_ID!),
                    { body: data.toJSON() }
                );
                await interaction.editReply(`✅ Reloaded and deployed command **/${data.name}** globally!`);
            } else {
                await rest.post(
                    Routes.applicationGuildCommands(process.env.CLIENT_ID!, interaction.guildId!),
                    { body: data.toJSON() }
                );
                await interaction.editReply(`✅ Reloaded and deployed command **/${data.name}** to this guild!`);
            }
        }
    } catch (error) {
        console.error(error);
        await interaction.editReply(`❌ Error reloading commands: \`${error}\``);
    }
}