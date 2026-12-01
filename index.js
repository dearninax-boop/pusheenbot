
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const prefix = ',';

client.once('ready', () => {
  console.log(`${client.user.tag} is online!`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  if (!message.content.startsWith(prefix)) return;

  const args = message.content.slice(prefix.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();
  const user = message.mentions.users.first();

  if (!user) return;

  const actions = {
    hug: 'gave a warm hug to',
    kiss: 'sent a friendly kiss to',
    pat: 'patted',
    cuddle: 'cuddled with',
    wave: 'waved at',
    slap: 'slapped'
  };

  if (actions[command]) {
    await message.channel.send(
      `${message.author} ${actions[command]} ${user} 💗`
    );
  }
});

client.login(process.env.DISCORD_TOKEN);
