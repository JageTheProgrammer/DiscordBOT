import { SlashCommandBuilder } from '@discordjs/builders';
import { CommandInteraction, Message, TextChannel, MessageFlags } from 'discord.js';

export const data = new SlashCommandBuilder()
    .setName('tic')
    .setDescription('Play Tic Tac Toe')
    .addUserOption(option =>
        option.setName('opponent').setDescription('Your opponent').setRequired(true)
    );

export async function execute(interaction: CommandInteraction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.channel || !interaction.channel.isTextBased()) {
        return interaction.reply({ content: '❌ This command can only be used in text channels.', flags: MessageFlags.Ephemeral });
    }

    const opponent = interaction.options.getUser('opponent', true);
    
    if (opponent.id === interaction.user.id) {
        return interaction.reply({ content: '❌ You cannot play against yourself!', flags: MessageFlags.Ephemeral });
    }

    const board = [
        ['1', '2', '3'],
        ['4', '5', '6'],
        ['7', '8', '9']
    ];
    
    let currentPlayer = interaction.user;
    let gameActive = true;
    let moves = 0;

    const displayBoard = () => {
        return board.map(row => row.join(' | ')).join('\n---------\n');
    };

    await interaction.reply(`🎮 **Tic Tac Toe**\n${interaction.user} vs ${opponent}\n\n${displayBoard()}\n\n${currentPlayer}'s turn! Choose a number (1-9)`);

    const channel = interaction.channel as TextChannel;
    const filter = (m: Message) => {
        return (m.author.id === interaction.user.id || m.author.id === opponent.id) && 
               gameActive && 
               ['1', '2', '3', '4', '5', '6', '7', '8', '9'].includes(m.content);
    };

    const collector = channel.createMessageCollector({ filter, time: 60000 });

    collector.on('collect', async (msg: Message) => {
        if (msg.author.id !== currentPlayer.id) {
            await msg.reply('❌ Not your turn!');
            return;
        }

        const position = parseInt(msg.content) - 1;
        const row = Math.floor(position / 3);
        const col = position % 3;

        if (board[row][col] === 'X' || board[row][col] === 'O') {
            await msg.reply('❌ That spot is already taken!');
            return;
        }

        const symbol = currentPlayer.id === interaction.user.id ? 'X' : 'O';
        board[row][col] = symbol;
        moves++;

        // Check win
        const win = checkWin(board, symbol);
        
        if (win) {
            await (msg.channel as TextChannel).send(`🎉 **${currentPlayer} wins!**\n\n${displayBoard()}`);
            gameActive = false;
            collector.stop();
        } else if (moves === 9) {
            await (msg.channel as TextChannel).send(`🤝 **It's a tie!**\n\n${displayBoard()}`);
            gameActive = false;
            collector.stop();
        } else {
            currentPlayer = currentPlayer.id === interaction.user.id ? opponent : interaction.user;
            await (msg.channel as TextChannel).send(`${displayBoard()}\n\n${currentPlayer}'s turn!`);
        }
    });

    collector.on('end', (_: any, reason: string) => {
        if (reason === 'time' && gameActive) {
            (interaction.channel as TextChannel).send('⏰ Time\'s up! Game ended.').catch(() => {});
        }
    });
}

function checkWin(board: string[][], symbol: string): boolean {
    // Rows
    for (let i = 0; i < 3; i++) {
        if (board[i][0] === symbol && board[i][1] === symbol && board[i][2] === symbol) return true;
    }
    // Columns
    for (let i = 0; i < 3; i++) {
        if (board[0][i] === symbol && board[1][i] === symbol && board[2][i] === symbol) return true;
    }
    // Diagonals
    if (board[0][0] === symbol && board[1][1] === symbol && board[2][2] === symbol) return true;
    if (board[0][2] === symbol && board[1][1] === symbol && board[2][0] === symbol) return true;
    
    return false;
}