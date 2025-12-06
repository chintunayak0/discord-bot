module.exports = {
    name: "verify",
    async execute(client, message) {
        const role = message.guild.roles.cache.get(process.env.VERIFICATION_ROLE_ID);
        await message.member.roles.add(role);
        message.reply("✔ You are now verified!");
    }
}
