module.exports = {
    name: "ticket",
    async execute(client, message) {
        const channel = await message.guild.channels.create({
            name: `ticket-${message.author.username}`,
            type: 0,
            parent: process.env.TICKET_CATEGORY_ID,
            permissionOverwrites: [
                { id: message.guild.id, deny: ["ViewChannel"] },
                { id: message.author.id, allow: ["ViewChannel"] }
            ]
        });

        channel.send("🎟️ Support will be here soon!");
    }
}
