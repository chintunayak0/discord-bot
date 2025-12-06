module.exports = {
    name: "clear",
    execute(client, message, args) {
        if (!message.member.permissions.has("ManageMessages"))
            return message.reply("No permission!");

        let amount = parseInt(args[0]) || 50;
        message.channel.bulkDelete(amount, true);
        message.channel.send(`🧹 Deleted ${amount} messages!`);
    }
}
