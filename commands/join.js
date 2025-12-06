const { joinVoiceChannel } = require("@discordjs/voice");

module.exports = {
    name: "join",
    description: "Join the user's voice channel",
    execute(message) {
        const voiceChannel = message.member.voice.channel;

        if (!voiceChannel)
            return message.reply("❌ You must be in a voice channel!");

        joinVoiceChannel({
            channelId: voiceChannel.id,
            guildId: voiceChannel.guild.id,
            adapterCreator: voiceChannel.guild.voiceAdapterCreator
        });

        message.reply("🎧 Joining your voice channel!");
    }
};
