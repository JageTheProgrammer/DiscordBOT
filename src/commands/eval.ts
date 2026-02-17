import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, MessageFlags } from 'discord.js';
import { inspect } from 'util';

export const data = new SlashCommandBuilder()
    .setName('eval')
    .setDescription('Execute JavaScript code (owner only)')
    .addStringOption(option =>
        option.setName('code')
            .setDescription('Code to execute')
            .setRequired(true)
    )
    .addBooleanOption(option =>
        option.setName('silent')
            .setDescription('Don\'t show output')
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    
    // Check if user is bot owner
    if (interaction.user.id !== process.env.OWNER_ID) {
        return interaction.reply({ 
            content: '❌ Only the bot owner can use this command.', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const code = interaction.options.getString('code', true);
    const silent = interaction.options.getBoolean('silent') || false;

    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    try {
        // Execute the code
        let evaled = await eval(code);
        
        if (typeof evaled !== 'string') {
            evaled = inspect(evaled, { depth: 0 });
        }
        
        // Clean the output
        const cleaned = evaled
            .replace(/`/g, '`' + String.fromCharCode(8203))
            .replace(/@/g, '@' + String.fromCharCode(8203));
        
        if (silent) {
            await interaction.editReply('✅ Code executed successfully (silent mode)');
            return;
        }
        
        // Split if too long
        if (cleaned.length > 1900) {
            const chunks = cleaned.match(/[\s\S]{1,1900}/g) || [];
            for (let i = 0; i < chunks.length; i++) {
                if (i === 0) {
                    await interaction.editReply(`📥 **Input:**\n\`\`\`js\n${code}\n\`\`\`\n📤 **Output (${i+1}/${chunks.length}):**\n\`\`\`js\n${chunks[i]}\n\`\`\``);
                } else {
                    await interaction.followUp({ 
                        content: `\`\`\`js\n${chunks[i]}\n\`\`\``,
                        flags: MessageFlags.Ephemeral 
                    });
                }
            }
        } else {
            await interaction.editReply(`📥 **Input:**\n\`\`\`js\n${code}\n\`\`\`\n📤 **Output:**\n\`\`\`js\n${cleaned}\n\`\`\``);
        }
    } catch (error) {
        await interaction.editReply(`❌ **Error:**\n\`\`\`js\n${error}\n\`\`\``);
    }
}