import dotenv from 'dotenv';
dotenv.config();

import { REST } from '@discordjs/rest';
import { Routes } from 'discord-api-types/v10';
import { data as askCommand } from './commands/ask.js';
import { data as clearCommand } from './commands/clear.js';
import { data as serverinfoCommand } from './commands/serverinfo.js';
import { data as pingCommand } from './commands/ping.js';
import { data as userinfoCommand } from './commands/userinfo.js';
import { data as avatarCommand } from './commands/avatar.js';
import { data as coinflipCommand } from './commands/coinflip.js';
import { data as membercountCommand } from './commands/membercount.js';
import { data as roleinfoCommand } from './commands/roleinfo.js';
import { data as emojiCommand } from './commands/emoji.js';
import { data as botinfoCommand } from './commands/botinfo.js';
import { data as randomCommand } from './commands/random.js';
import { data as eightballCommand } from './commands/8ball.js';
import { data as sayCommand } from './commands/say.js';
import { data as weatherCommand } from './commands/weather.js';
import { data as uptimeCommand } from './commands/uptime.js';
import { data as pollCommand } from './commands/poll.js';
import { data as remindCommand } from './commands/remind.js';
import { data as calcCommand } from './commands/calculator.js';
import { data as colorCommand } from './commands/color.js';
import { data as dogCommand } from './commands/dog.js';
import { data as catCommand } from './commands/cat.js';
import { data as memeCommand } from './commands/meme.js';
import { data as jokeCommand } from './commands/joke.js';
import { data as factCommand } from './commands/fact.js';
import { data as adviceCommand } from './commands/advice.js';
import { data as quoteCommand } from './commands/quote.js';
import { data as rpsCommand } from './commands/rps.js';
import { data as rollCommand } from './commands/roll.js';
import { data as channelinfoCommand } from './commands/channelinfo.js';
import { data as inviteCommand } from './commands/invite.js';
import { data as supportCommand } from './commands/support.js';
import { data as kickCommand } from './commands/kick.js';
import { data as banCommand } from './commands/ban.js';
import { data as timeoutCommand } from './commands/timeout.js';
import { data as unbanCommand } from './commands/unban.js';
import { data as lockCommand } from './commands/lock.js';
import { data as unlockCommand } from './commands/unlock.js';
import { data as translateCommand } from './commands/translate.js';
import { data as qrcodeCommand } from './commands/qrcode.js';
import { data as githubCommand } from './commands/github.js';
import { data as urbanCommand } from './commands/urban.js';
import { data as cryptoCommand } from './commands/crypto.js';
import { data as stockCommand } from './commands/stock.js';
import { data as defineCommand } from './commands/define.js';
import { data as animeCommand } from './commands/anime.js';
import { data as foxCommand } from './commands/fox.js';
import { data as pandaCommand } from './commands/panda.js';
import { data as birdCommand } from './commands/bird.js';
import { data as koalaCommand } from './commands/koala.js';
import { data as racoonCommand } from "./commands/racoon.js";
import { data as kangarooCommand } from './commands/kangaroo.js';
import { data as dadjokeCommand } from './commands/dadjoke.js';
import { data as whyCommand } from './commands/why.js';
import { data as catfactCommand } from './commands/catfact.js';
import { data as dogfactCommand } from './commands/dogfact.js';
import { data as reverseCommand } from './commands/reverse.js';
import { data as uppercaseCommand } from './commands/uppercase.js';
import { data as lowercaseCommand } from './commands/lowercase.js';
import { data as lengthCommand } from './commands/length.js';
import { data as countCommand } from './commands/count.js';
import { data as hexCommand } from './commands/hex.js';
import { data as binCommand } from './commands/bin.js';
import { data as asciiCommand } from './commands/ascii.js';
import { data as slowmodeCommand } from './commands/slowmode.js';
import { data as nickCommand } from './commands/nick.js';
import { data as moveCommand } from './commands/move.js';
import { data as avatarhistoryCommand } from './commands/avatarhistory.js';
import { data as steamCommand } from './commands/steam.js';
import { data as minecraftCommand } from './commands/minecraft.js';
import { data as encodeCommand } from './commands/encode.js';
import { data as decodeCommand } from './commands/decode.js';
import { data as passwordCommand } from './commands/password.js';
import { data as uuidCommand } from './commands/uuid.js';
import { data as hashCommand } from './commands/hash.js';
import { data as shipCommand } from './commands/ship.js';
import { data as rateCommand } from './commands/rate.js';
import { data as howgayCommand } from './commands/howgay.js';
import { data as roastCommand } from './commands/roast.js';
import { data as complimentCommand } from './commands/compliment.js';
import { data as primeCommand } from './commands/prime.js';
import { data as fibonacciCommand } from './commands/fibonacci.js';
import { data as factorialCommand } from './commands/factorial.js';
import { data as percentageCommand } from './commands/percentage.js';
import { data as warnCommand } from './commands/warn.js';
import { data as purgeCommand } from './commands/purge.js';
import { data as renameCommand } from './commands/rename.js';
import { data as botstatsCommand } from './commands/botstats.js';
import { data as permissionsCommand } from './commands/permissions.js';
import { data as emojistatsCommand } from './commands/emojistats.js';
import { data as guessCommand } from './commands/guess.js';
import { data as ticCommand } from './commands/tic.js';
import { data as russianCommand } from './commands/russian.js';
import { data as balanceCommand } from './commands/balance.js';
import { data as dailyCommand } from './commands/daily.js';
import { data as giveCommand } from './commands/give.js';
import { data as triviaCommand } from './commands/trivia.js';
import { data as emojifyCommand } from './commands/emojify.js';
import { data as serversCommand } from './commands/servers.js';
import { data as helpCommand } from './commands/help.js';

// New commands
import { data as musicCommand } from './commands/music.js';
import { data as muteCommand } from './commands/mute.js';
import { data as unmuteCommand } from './commands/unmute.js';
import { data as deafenCommand } from './commands/deafen.js';
import { data as undeafenCommand } from './commands/undeafen.js';
import { data as disconnectCommand } from './commands/disconnect.js';
import { data as voicekickCommand } from './commands/voicekick.js';
import { data as historyCommand } from './commands/history.js';
import { data as warningsCommand } from './commands/warnings.js';
import { data as auditCommand } from './commands/audit.js';
import { data as systemCommand } from './commands/system.js';
import { data as reloadCommand } from './commands/reload.js';
import { data as evalCommand } from './commands/eval.js';
import { data as execCommand } from './commands/exec.js';
import { data as gitCommand } from './commands/git.js';
import { data as backupCommand } from './commands/backup.js';
import { data as pm2Command } from './commands/pm2.js';
import { data as envCommand } from './commands/env.js';

const commands = [
  askCommand.toJSON(),
  clearCommand.toJSON(),
  serverinfoCommand.toJSON(),
  pingCommand.toJSON(),
  userinfoCommand.toJSON(),
  avatarCommand.toJSON(),
  coinflipCommand.toJSON(),
  membercountCommand.toJSON(),
  roleinfoCommand.toJSON(),
  emojiCommand.toJSON(),
  botinfoCommand.toJSON(),
  randomCommand.toJSON(),
  eightballCommand.toJSON(),
  sayCommand.toJSON(),
  weatherCommand.toJSON(),
  uptimeCommand.toJSON(),
  pollCommand.toJSON(),
  remindCommand.toJSON(),
  calcCommand.toJSON(),
  colorCommand.toJSON(),
  dogCommand.toJSON(),
  catCommand.toJSON(),
  memeCommand.toJSON(),
  jokeCommand.toJSON(),
  factCommand.toJSON(),
  adviceCommand.toJSON(),
  quoteCommand.toJSON(),
  rpsCommand.toJSON(),
  rollCommand.toJSON(),
  channelinfoCommand.toJSON(),
  inviteCommand.toJSON(),
  supportCommand.toJSON(),
  kickCommand.toJSON(),
  banCommand.toJSON(),
  timeoutCommand.toJSON(),
  unbanCommand.toJSON(),
  lockCommand.toJSON(),
  unlockCommand.toJSON(),
  translateCommand.toJSON(),
  qrcodeCommand.toJSON(),
  githubCommand.toJSON(),
  urbanCommand.toJSON(),
  cryptoCommand.toJSON(),
  stockCommand.toJSON(),
  defineCommand.toJSON(),
  animeCommand.toJSON(),
  foxCommand.toJSON(),
  pandaCommand.toJSON(),
  birdCommand.toJSON(),
  koalaCommand.toJSON(),
  racoonCommand.toJSON(),
  kangarooCommand.toJSON(),
  dadjokeCommand.toJSON(),
  whyCommand.toJSON(),
  catfactCommand.toJSON(),
  dogfactCommand.toJSON(),
  reverseCommand.toJSON(),
  uppercaseCommand.toJSON(),
  lowercaseCommand.toJSON(),
  lengthCommand.toJSON(),
  countCommand.toJSON(),
  hexCommand.toJSON(),
  binCommand.toJSON(),
  asciiCommand.toJSON(),
  slowmodeCommand.toJSON(),
  nickCommand.toJSON(),
  moveCommand.toJSON(),
  avatarhistoryCommand.toJSON(),
  steamCommand.toJSON(),
  minecraftCommand.toJSON(),
  encodeCommand.toJSON(),
  decodeCommand.toJSON(),
  passwordCommand.toJSON(),
  uuidCommand.toJSON(),
  hashCommand.toJSON(),
  shipCommand.toJSON(),
  rateCommand.toJSON(),
  howgayCommand.toJSON(),
  roastCommand.toJSON(),
  complimentCommand.toJSON(),
  primeCommand.toJSON(),
  fibonacciCommand.toJSON(),
  factorialCommand.toJSON(),
  percentageCommand.toJSON(),
  warnCommand.toJSON(),
  purgeCommand.toJSON(),
  renameCommand.toJSON(),
  botstatsCommand.toJSON(),
  permissionsCommand.toJSON(),
  emojistatsCommand.toJSON(),
  guessCommand.toJSON(),
  ticCommand.toJSON(),
  russianCommand.toJSON(),
  balanceCommand.toJSON(),
  dailyCommand.toJSON(),
  giveCommand.toJSON(),
  triviaCommand.toJSON(),
  emojifyCommand.toJSON(),
  serversCommand.toJSON(),
  helpCommand.toJSON(),
  musicCommand.toJSON(),
  muteCommand.toJSON(),
  unmuteCommand.toJSON(),
  deafenCommand.toJSON(),
  undeafenCommand.toJSON(),
  disconnectCommand.toJSON(),
  voicekickCommand.toJSON(),
  historyCommand.toJSON(),
  warningsCommand.toJSON(),
  auditCommand.toJSON(),
  systemCommand.toJSON(),
  reloadCommand.toJSON(),
  evalCommand.toJSON(),
  execCommand.toJSON(),
  gitCommand.toJSON(),
  backupCommand.toJSON(),
  pm2Command.toJSON(),
  envCommand.toJSON()
];

const clientId = process.env.CLIENT_ID!;
const token = process.env.DISCORD_TOKEN!;

const rest = new REST({ version: '10' }).setToken(token);

(async () => {
  try {
    console.log('Deploying commands...');
    console.log(`Registering ${commands.length} commands:`);
    
    await rest.put(Routes.applicationCommands(clientId), { body: commands });
    console.log('✅ Commands deployed successfully!');
  } catch (err) {
    console.error('❌ Error deploying commands:', err);
  }
})();