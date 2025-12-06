const { joinVoiceChannel, createAudioPlayer, createAudioResource } = require("@discordjs/voice");
const ytdl = require("ytdl-core");

module.exports = {
    name: "play",
    async execute(client, message, args) {
        const vc = message.member.voice.channel;
        if (!vc) return message.reply("Join a voice channel!");

        const url = args[0];
        if (!ytdl.validateURL(url)) return message.reply("Give a valid YouTube link!");

        const stream = ytdl(url, { filter: "audioonly" });
        const player = createAudioPlayer();
        const resource = createAudioResource(stream);

        joinVoiceChannel({
            channelId: vc.id,
            guildId: message.guild.id,
            adapterCreator: message.guild.voiceAdapterCreator
        }).subscribe(player);

        player.play(resource);
        message.channel.send("🎶 Playing music!");
    }
}
