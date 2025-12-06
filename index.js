require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { Client, Collection, GatewayIntentBits, Partials } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildVoiceStates
    ],
    partials: [Partials.Channel]
});

client.commands = new Collection();
const prefix = process.env.PREFIX;

// Load Commands
const commandFiles = fs.readdirSync("./commands").filter(file => file.endsWith(".js"));
for (const file of commandFiles) {
    const command = require(`./commands/${file}`);
    client.commands.set(command.name, command);
}

// Events
client.on("ready", () => {
    console.log(`🔥 Bot is online as ${client.user.tag}`);
    client.user.setActivity("Managing Everything 😎");
});

// Welcome System
client.on("guildMemberAdd", async (member) => {
    const channel = member.guild.channels.cache.get(process.env.WELCOME_CHANNEL_ID);
    if (!channel) return;

    channel.send({ content: `👋 Welcome <@${member.id}> to **${member.guild.name}**! ❤️` });
    member.send(`Welcome to ${member.guild.name}! 🎉 You are awesome ❤️`);
});

// Message Handler
client.on("messageCreate", async (message) => {
    if (!message.content.startsWith(prefix) || message.author.bot) return;
    const args = message.content.slice(prefix.length).split(/ +/);
    const cmd = args.shift().toLowerCase();

    const command = client.commands.get(cmd);
    if (command) command.execute(client, message, args);
});

// Auto-moderation
const badWords = ["fuck", "bitch", "shit"];
client.on("messageCreate", (message) => {
    if (badWords.some(word => message.content.toLowerCase().includes(word))) {
        message.delete();
        message.channel.send(`⚠️ ${message.author}, no bad words!`);
    }
});

client.login(process.env.TOKEN);
