module.exports = {
    name: "ban",
    execute(client, message, args) {
        const member = message.mentions.members.first();
        if (!member) return message.reply("Mention user!");
        member.ban();
        message.channel.send(`🔨 Banned ${member.user.tag}`);
    }
}
