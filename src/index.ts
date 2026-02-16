import dotenv from 'dotenv';
dotenv.config();

import {
    Client,
    Collection,
    CommandInteraction,
    GatewayIntentBits,
} from 'discord.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export interface BotClient extends Client {
    commands: Collection<
        string,
        { data: any; execute: (interaction: CommandInteraction) => Promise<void> }
    >;
}

// ✅ Initialize client (SERVER ONLY)
const client: BotClient = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
    ],
}) as BotClient;

client.commands = new Collection();

// ESM __dirname fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load commands dynamically
async function loadCommands() {
    const commandsPath = path.join(__dirname, 'commands');
    const commandFiles = fs
        .readdirSync(commandsPath)
        .filter(f => f.endsWith('.ts') || f.endsWith('.js'));

    for (const file of commandFiles) {
        try {
            const { data, execute } = await import(`./commands/${file}`);
            client.commands.set(data.name, { data, execute });
            console.log('✅ Loaded command:', data.name);
        } catch (error) {
            console.error(`❌ Failed to load command ${file}:`, error);
        }
    }
}

// Ready event
client.once('ready', () => {
    console.log(`✅ Logged in as ${client.user?.tag}`);
});

// Handle interactions (SERVER ONLY)
client.on('interactionCreate', async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    // ❗ BLOCK commands in DMs
    if (!interaction.guild) {
        return interaction.reply({
            content: '❌ Commands can only be used inside a server.',
            ephemeral: true
        });
    }

    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    try {
        await command.execute(interaction);
    } catch (err) {
        console.error(`❌ Error executing command ${interaction.commandName}:`, err);

        try {
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: '❌ Error executing command' });
            } else {
                await interaction.reply({
                    content: '❌ Error executing command',
                    ephemeral: true
                });
            }
        } catch {}
    }
});

// Initialize bot
async function init() {
    try {
        await loadCommands();
        await client.login(process.env.DISCORD_TOKEN);
        console.log('✅ Bot is running!');
    } catch (error) {
        console.error('❌ Failed to start bot:', error);
        process.exit(1);
    }
}

process.on('unhandledRejection', (error) => {
    console.error('Unhandled rejection:', error);
});

init();

export { client };
