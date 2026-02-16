import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, EmbedBuilder, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('help')
    .setDescription('Get help with bot commands')
    .addStringOption(option =>
        option.setName('category')
            .setDescription('Command category')
            .setRequired(false)
            .addChoices(
                { name: '📊 Utility', value: 'utility' },
                { name: '🎮 Fun', value: 'fun' },
                { name: '🛡️ Moderation', value: 'moderation' },
                { name: 'ℹ️ Information', value: 'info' },
                { name: '🧮 Math', value: 'math' },
                { name: '🐾 Animals', value: 'animals' },
                { name: '🔧 Text', value: 'text' },
                { name: '💰 Economy', value: 'economy' },
                { name: '🎯 Games', value: 'games' },
                { name: '🌐 API', value: 'api' }
            )
    )
    .addStringOption(option =>
        option.setName('command')
            .setDescription('Specific command to get help with')
            .setRequired(false)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;

    const category = interaction.options.getString('category');
    const specificCommand = interaction.options.getString('command');

    // If specific command is requested
    if (specificCommand) {
        await showCommandHelp(interaction, specificCommand);
        return;
    }

    // If category is specified
    if (category) {
        await showCategoryHelp(interaction, category);
        return;
    }

    // Show main help menu
    await showMainHelp(interaction);
}

async function showMainHelp(interaction: CommandInteraction) {
    const embed = new EmbedBuilder()
        .setTitle('🤖 Bot Commands Help')
        .setDescription('Here are all available command categories. Use `/help <category>` to see commands in a category, or `/help <command>` for specific command help.')
        .setColor(0x5865F2)
        .addFields(
            {
                name: '📊 Utility',
                value: '`/ping`, `/uptime`, `/invite`, `/support`, `/botinfo`, `/botstats`, `/color`, `/calc`, `/random`, `/password`, `/uuid`, `/hash`, `/encode`, `/decode`, `/qrcode`, `/remind`',
                inline: false
            },
            {
                name: '🎮 Fun',
                value: '`/8ball`, `/coinflip`, `/rps`, `/roll`, `/ship`, `/rate`, `/howgay`, `/roast`, `/compliment`, `/emojify`, `/meme`, `/joke`, `/dadjoke`, `/why`, `/fact`, `/advice`, `/quote`',
                inline: false
            },
            {
                name: '🛡️ Moderation',
                value: '`/clear`, `/kick`, `/ban`, `/unban`, `/timeout`, `/warn`, `/lock`, `/unlock`, `/slowmode`, `/rename`, `/nick`, `/move`, `/purge`',
                inline: false
            },
            {
                name: 'ℹ️ Information',
                value: '`/serverinfo`, `/userinfo`, `/avatar`, `/membercount`, `/roleinfo`, `/channelinfo`, `/emoji`, `/emojistats`, `/permissions`, `/servers`, `/avatarhistory`',
                inline: false
            },
            {
                name: '🧮 Math',
                value: '`/calc`, `/prime`, `/fibonacci`, `/factorial`, `/percentage`, `/hex`, `/bin`, `/ascii`',
                inline: false
            },
            {
                name: '🐾 Animals',
                value: '`/dog`, `/cat`, `/fox`, `/panda`, `/bird`, `/koala`, `/racoon`, `/kangaroo`, `/catfact`, `/dogfact`',
                inline: false
            },
            {
                name: '🔧 Text',
                value: '`/reverse`, `/uppercase`, `/lowercase`, `/length`, `/count`, `/say`, `/translate`, `/define`, `/urban`',
                inline: false
            },
            {
                name: '💰 Economy',
                value: '`/balance`, `/daily`, `/give`',
                inline: false
            },
            {
                name: '🎯 Games',
                value: '`/guess`, `/tic`, `/russian`, `/trivia`',
                inline: false
            },
            {
                name: '🌐 API',
                value: '`/ask`, `/weather`, `/github`, `/steam`, `/minecraft`, `/crypto`, `/stock`, `/anime`',
                inline: false
            }
        )
        .addFields({
            name: '📝 Total Commands',
            value: `**${getTotalCommands()}** commands available!`,
            inline: false
        })
        .setFooter({ 
            text: `Requested by ${interaction.user.tag} • Use /help <category> for more details`,
            iconURL: interaction.user.displayAvatarURL()
        })
        .setTimestamp();

    await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
}

async function showCategoryHelp(interaction: CommandInteraction, category: string) {
    const embeds: Record<string, any> = {
        utility: {
            title: '📊 Utility Commands',
            description: 'Useful tools and utilities',
            color: 0x3498db,
            commands: [
                { name: '/ping', description: 'Check bot latency' },
                { name: '/uptime', description: 'Check how long the bot has been running' },
                { name: '/invite', description: 'Get bot invite link' },
                { name: '/support', description: 'Get support server link' },
                { name: '/botinfo', description: 'Get information about the bot' },
                { name: '/botstats', description: 'Detailed bot statistics' },
                { name: '/color', description: 'Get information about a color' },
                { name: '/calc', description: 'Simple calculator' },
                { name: '/random', description: 'Generate a random number' },
                { name: '/password', description: 'Generate a random password' },
                { name: '/uuid', description: 'Generate a random UUID' },
                { name: '/hash', description: 'Generate hash of text' },
                { name: '/encode', description: 'Encode text to base64' },
                { name: '/decode', description: 'Decode base64 text' },
                { name: '/qrcode', description: 'Generate a QR code' },
                { name: '/remind', description: 'Set a reminder' }
            ]
        },
        fun: {
            title: '🎮 Fun Commands',
            description: 'Entertainment and fun',
            color: 0xe67e22,
            commands: [
                { name: '/8ball', description: 'Ask the magic 8-ball a question' },
                { name: '/coinflip', description: 'Flip a coin' },
                { name: '/rps', description: 'Play Rock Paper Scissors' },
                { name: '/roll', description: 'Roll a dice' },
                { name: '/ship', description: 'Ship two users together' },
                { name: '/rate', description: 'Rate something' },
                { name: '/howgay', description: 'Check how gay someone is' },
                { name: '/roast', description: 'Roast someone' },
                { name: '/compliment', description: 'Compliment someone' },
                { name: '/emojify', description: 'Convert text to emojis' },
                { name: '/meme', description: 'Get a random meme' },
                { name: '/joke', description: 'Get a random joke' },
                { name: '/dadjoke', description: 'Get a dad joke' },
                { name: '/why', description: 'Get a random "why" fact' },
                { name: '/fact', description: 'Get a random fact' },
                { name: '/advice', description: 'Get a random piece of advice' },
                { name: '/quote', description: 'Get a random inspirational quote' }
            ]
        },
        moderation: {
            title: '🛡️ Moderation Commands',
            description: 'Server moderation tools',
            color: 0xe74c3c,
            commands: [
                { name: '/clear', description: 'Clear messages' },
                { name: '/kick', description: 'Kick a member' },
                { name: '/ban', description: 'Ban a member' },
                { name: '/unban', description: 'Unban a user' },
                { name: '/timeout', description: 'Timeout a member' },
                { name: '/warn', description: 'Warn a member' },
                { name: '/lock', description: 'Lock a channel' },
                { name: '/unlock', description: 'Unlock a channel' },
                { name: '/slowmode', description: 'Set slowmode in channel' },
                { name: '/rename', description: 'Rename a channel' },
                { name: '/nick', description: 'Change nickname of a member' },
                { name: '/move', description: 'Move a member to another voice channel' },
                { name: '/purge', description: 'Purge messages from a user' }
            ]
        },
        info: {
            title: 'ℹ️ Information Commands',
            description: 'Get information about the server and users',
            color: 0x2ecc71,
            commands: [
                { name: '/serverinfo', description: 'Get information about the server' },
                { name: '/userinfo', description: 'Get information about a user' },
                { name: '/avatar', description: 'Get a user\'s avatar' },
                { name: '/membercount', description: 'Get member count information' },
                { name: '/roleinfo', description: 'Get information about a role' },
                { name: '/channelinfo', description: 'Get information about a channel' },
                { name: '/emoji', description: 'List all emojis in the server' },
                { name: '/emojistats', description: 'Get emoji statistics' },
                { name: '/permissions', description: 'Check a user\'s permissions' },
                { name: '/servers', description: 'List all servers the bot is in (owner only)' },
                { name: '/avatarhistory', description: 'Get a user\'s avatar history' }
            ]
        },
        math: {
            title: '🧮 Math Commands',
            description: 'Mathematical operations and conversions',
            color: 0xf1c40f,
            commands: [
                { name: '/calc', description: 'Simple calculator' },
                { name: '/prime', description: 'Check if a number is prime' },
                { name: '/fibonacci', description: 'Generate Fibonacci sequence' },
                { name: '/factorial', description: 'Calculate factorial' },
                { name: '/percentage', description: 'Calculate percentage' },
                { name: '/hex', description: 'Convert decimal to hexadecimal' },
                { name: '/bin', description: 'Convert decimal to binary' },
                { name: '/ascii', description: 'Get ASCII value of a character' }
            ]
        },
        animals: {
            title: '🐾 Animal Commands',
            description: 'Random animal images and facts',
            color: 0xe67e22,
            commands: [
                { name: '/dog', description: 'Get a random dog image' },
                { name: '/cat', description: 'Get a random cat image' },
                { name: '/fox', description: 'Get a random fox image' },
                { name: '/panda', description: 'Get a random panda image' },
                { name: '/bird', description: 'Get a random bird image' },
                { name: '/koala', description: 'Get a random koala image' },
                { name: '/racoon', description: 'Get a random racoon image' },
                { name: '/kangaroo', description: 'Get a random kangaroo image' },
                { name: '/catfact', description: 'Get a random cat fact' },
                { name: '/dogfact', description: 'Get a random dog fact' }
            ]
        },
        text: {
            title: '🔧 Text Commands',
            description: 'Text manipulation and utilities',
            color: 0x9b59b6,
            commands: [
                { name: '/reverse', description: 'Reverse text' },
                { name: '/uppercase', description: 'Convert text to uppercase' },
                { name: '/lowercase', description: 'Convert text to lowercase' },
                { name: '/length', description: 'Get text length' },
                { name: '/count', description: 'Count words in text' },
                { name: '/say', description: 'Make the bot say something' },
                { name: '/translate', description: 'Translate text' },
                { name: '/define', description: 'Define a word' },
                { name: '/urban', description: 'Search Urban Dictionary' }
            ]
        },
        economy: {
            title: '💰 Economy Commands',
            description: 'Virtual economy system',
            color: 0xf1c40f,
            commands: [
                { name: '/balance', description: 'Check your balance' },
                { name: '/daily', description: 'Claim your daily reward' },
                { name: '/give', description: 'Give coins to another user' }
            ]
        },
        games: {
            title: '🎯 Games',
            description: 'Play games with the bot',
            color: 0xe67e22,
            commands: [
                { name: '/guess', description: 'Start a number guessing game' },
                { name: '/tic', description: 'Play Tic Tac Toe' },
                { name: '/russian', description: 'Play Russian Roulette' },
                { name: '/trivia', description: 'Test your knowledge' }
            ]
        },
        api: {
            title: '🌐 API Commands',
            description: 'Commands that use external APIs',
            color: 0x3498db,
            commands: [
                { name: '/ask', description: 'Ask AI using Groq' },
                { name: '/weather', description: 'Get weather information' },
                { name: '/github', description: 'Get GitHub user info' },
                { name: '/steam', description: 'Search for a Steam game' },
                { name: '/minecraft', description: 'Get Minecraft user info' },
                { name: '/crypto', description: 'Get cryptocurrency price' },
                { name: '/stock', description: 'Get stock price' },
                { name: '/anime', description: 'Search for an anime' }
            ]
        }
    };

    const categoryData = embeds[category];
    if (!categoryData) {
        return interaction.reply({ 
            content: '❌ Invalid category!', 
            flags: MessageFlags.Ephemeral 
        });
    }

    const embed = new EmbedBuilder()
        .setTitle(categoryData.title)
        .setDescription(categoryData.description)
        .setColor(categoryData.color)
        .setFooter({ 
            text: `Requested by ${interaction.user.tag} • Use /help <command> for specific command details`,
            iconURL: interaction.user.displayAvatarURL()
        })
        .setTimestamp();

    categoryData.commands.forEach((cmd: any) => {
        embed.addFields({ name: cmd.name, value: cmd.description, inline: true });
    });

    await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
}

async function showCommandHelp(interaction: CommandInteraction, commandName: string) {
    const commands: Record<string, any> = {
        ping: {
            name: '/ping',
            description: 'Check bot latency',
            usage: '/ping',
            example: '/ping',
            notes: 'Returns bot and API latency in milliseconds'
        },
        ask: {
            name: '/ask',
            description: 'Ask AI using Groq',
            usage: '/ask <question> [model]',
            example: '/ask "What is the capital of France?" model:Llama-3.3-70B',
            notes: 'Available models: Llama-3.3-70B, Llama-3.1-70B, Llama-3.1-8B, Mixtral-8x7B, Gemma-2-9B'
        },
        weather: {
            name: '/weather',
            description: 'Get weather information for a city',
            usage: '/weather <city> [units]',
            example: '/weather London units:Celsius',
            notes: 'Units can be Celsius or Fahrenheit'
        },
        clear: {
            name: '/clear',
            description: 'Clear messages from a channel',
            usage: '/clear <amount>',
            example: '/clear 10',
            notes: 'Requires "Manage Messages" permission. Max 100 messages.'
        },
        serverinfo: {
            name: '/serverinfo',
            description: 'Get information about the server',
            usage: '/serverinfo',
            example: '/serverinfo',
            notes: 'Shows server statistics, member count, channel counts, and more'
        },
        userinfo: {
            name: '/userinfo',
            description: 'Get information about a user',
            usage: '/userinfo [user]',
            example: '/userinfo @username',
            notes: 'If no user is specified, shows your own info'
        },
        avatar: {
            name: '/avatar',
            description: "Get a user's avatar",
            usage: '/avatar [user]',
            example: '/avatar @username',
            notes: 'Returns the user\'s avatar in high resolution'
        },
        coinflip: {
            name: '/coinflip',
            description: 'Flip a coin',
            usage: '/coinflip [call]',
            example: '/coinflip call:heads',
            notes: 'You can optionally call heads or tails'
        },
        '8ball': {
            name: '/8ball',
            description: 'Ask the magic 8-ball a question',
            usage: '/8ball <question>',
            example: '/8ball "Will I win the lottery?"',
            notes: 'Returns a random response from the magic 8-ball'
        },
        calc: {
            name: '/calc',
            description: 'Simple calculator',
            usage: '/calc <num1> <operation> <num2>',
            example: '/calc num1:10 operation:+ num2:5',
            notes: 'Operations: + (add), - (subtract), * (multiply), / (divide), ^ (power)'
        },
        kick: {
            name: '/kick',
            description: 'Kick a member from the server',
            usage: '/kick <user> [reason]',
            example: '/kick @username reason:Spam',
            notes: 'Requires "Kick Members" permission'
        },
        ban: {
            name: '/ban',
            description: 'Ban a member from the server',
            usage: '/ban <user> [reason]',
            example: '/ban @username reason:Harassment',
            notes: 'Requires "Ban Members" permission'
        },
        timeout: {
            name: '/timeout',
            description: 'Timeout a member',
            usage: '/timeout <user> <minutes> [reason]',
            example: '/timeout @username minutes:10 reason:Spam',
            notes: 'Requires "Moderate Members" permission'
        }
    };

    const cmd = commands[commandName.toLowerCase()];
    if (!cmd) {
        return interaction.reply({ 
            content: `❌ Command \`/${commandName}\` not found!`, 
            flags: MessageFlags.Ephemeral 
        });
    }

    const embed = new EmbedBuilder()
        .setTitle(`📘 Command Help: ${cmd.name}`)
        .setDescription(cmd.description)
        .setColor(0x5865F2)
        .addFields(
            { name: '📝 Usage', value: `\`${cmd.usage}\``, inline: false },
            { name: '📋 Example', value: `\`${cmd.example}\``, inline: false },
            { name: '📌 Notes', value: cmd.notes, inline: false }
        )
        .setFooter({ 
            text: `Requested by ${interaction.user.tag}`,
            iconURL: interaction.user.displayAvatarURL()
        })
        .setTimestamp();

    await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
}

function getTotalCommands(): number {
    // Count all commands (excluding help itself)
    return 95; // Update this number as you add/remove commands
}