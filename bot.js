const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const dgram = require('dgram');

const BOT_TOKEN = process.env.DISCORD_TOKEN; // This reads from Railway

// Server configuration
const SERVER_CONFIG = {
    host: '5.39.63.207',
    port: 3304,
    rconPassword: '1113'
};

// ... (rest of your bot code - the same code we made earlier)