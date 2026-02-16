import dotenv from 'dotenv';
dotenv.config();

import { REST, Routes } from 'discord.js';

const token = process.env.DISCORD_TOKEN!;
const clientId = process.env.CLIENT_ID!;
const guildId = process.env.GUILD_ID; // optional (for guild commands)

const rest = new REST({ version: '10' }).setToken(token);

async function clearCommands() {
  try {
    console.log('🗑 Clearing application commands...');

    // ===== Clear GLOBAL commands =====
    await rest.put(
      Routes.applicationCommands(clientId),
      { body: [] }
    );

    console.log('✅ Cleared GLOBAL commands');

    // ===== Clear GUILD commands (if provided) =====
    if (guildId) {
      await rest.put(
        Routes.applicationGuildCommands(clientId, guildId),
        { body: [] }
      );

      console.log('✅ Cleared GUILD commands');
    }

    console.log('🎉 All commands removed successfully!');
  } catch (error) {
    console.error('❌ Failed to clear commands:', error);
  }
}

clearCommands();
