module.exports = {
    name: "kick",
    execute(client, message, args) {
        const member = message.mentions.members.first();
        if (!member) return message.reply("Mention user!");
        member.kick();
        message.channel.send(`👢 Kicked ${member.user.tag}`);
    }
}
