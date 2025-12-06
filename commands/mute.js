module.exports = {
    name: "mute",
    execute(client, message, args) {
        const member = message.mentions.members.first();
        const role = message.guild.roles.cache.find(r => r.name === "Muted");
        if (!role) return message.reply("Make a role named Muted!");

        member.roles.add(role);
        message.channel.send(`🔇 Muted ${member.user.tag}`);
    }
}
