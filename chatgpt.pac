const items = [
"ab.chatgpt.com",
"android.chat.openai.com",
"api.openai.com",
"arena.openai.com",
"auth.openai.com",
"auth0.openai.com",
"beta.api.openai.com",
"beta.openai.com",
"blog.openai.com",
"cdn.auth0.com",
"cdn.oaistatic.com",
"cdn.openai.com",
"chat.openai.com",
"chatgpt.com",
"community.openai.com",
"contest.openai.com",
"d.docs.live.net",
"debate-game.openai.com",
"discuss.openai.com",
"files.oaiusercontent.com",
"gpt3-openai.com",
"gym.openai.com",
"help.openai.com",
"ios.chat.openai.com",
"jukebox.openai.com",
"labs.openai.com",
"microscope.openai.com",
"mobile.events.data.microsoft.com",
"oaistatic.com",
"openai.com",
"openai.fund",
"openai.org",
"platform.api.openai.com",
"platform.openai.com",
"realtime.chatgpt.com",
"spinningup.openai.com",
"tcr9i.chat.openai.com",
"universe.openai.com",
"webrtc.chatgpt.com",
"ws.chatgpt.com",
"www.chatgpt.com",
"www.openai.com"
];
function FindProxyForURL(url, host) {
    for (domain of items) {
        if (host === domain || shExpMatch(host, "*." + domain)) {
            return "PROXY 51.75.170.65:3128; DIRECT";
        }
    }

    return "DIRECT";
}

    return "DIRECT";
}
