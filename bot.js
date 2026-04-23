const { Client, GatewayIntentBits } = require('discord.js');
const https = require('https');

const DISCORD_BOT_TOKEN = process.env.JARVIS_BOT_TOKEN;
const JARVIS_LISTENER_URL = process.env.JARVIS_LISTENER_URL;
const JARVIS_SECRET = process.env.JARVIS_SECRET;

const MONITORED_CHANNELS = new Set([
  '1496925134609711195', // #jarvis-tasks
  '1496925133015744544', // #jarvis-research
  '1496925136048230420', // #jarvis-sable-handoff
  '1496600518066180137', // #fox-approvals
  '1496600540606500957', // #nicholas-fox-ops
]);

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once('ready', () => {
  console.log(`🧠 Jarvis Gateway online as ${client.user.tag}`);
  console.log(`👂 Monitoring ${MONITORED_CHANNELS.size} channels`);
});

client.on('messageCreate', async (message) => {
  if (!MONITORED_CHANNELS.has(message.channel.id)) return;
  if (message.author.id === '1496925968822960309') return;

  const payload = JSON.stringify({
    channel_id: message.channel.id,
    channel_name: message.channel.name,
    author_id: message.author.id,
    author_username: message.author.username,
    content: message.content,
    message_id: message.id,
    is_bot: message.author.bot,
    guild_id: message.guild.id,
  });

  const url = new URL(JARVIS_LISTENER_URL);
  const options = {
    hostname: url.hostname,
    path: url.pathname,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload),
      'x-jarvis-secret': JARVIS_SECRET,
    },
  };

  const req = https.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
      console.log(`[${new Date().toISOString()}] #${message.channel.name} | ${message.author.username}: ${message.content.slice(0, 60)}`);
      console.log(`→ Response: ${res.statusCode} ${data}`);
    });
  });

  req.on('error', (err) => {
    console.error('Forward error:', err.message);
  });

  req.write(payload);
  req.end();
});

client.login(DISCORD_BOT_TOKEN);
