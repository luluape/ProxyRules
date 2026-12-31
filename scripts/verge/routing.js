// Clash Verge Rev • ProxyRules Mihomo • run after subscription conversion.
// Switch via the first selector. Both rule sets stay loaded.
function main(config) {
    const groups = config["proxy-groups"] || [];
    const names = groups.map(g => g.name);
    if (names[0] === "选择代理" && config.rules && config.rules.includes("RULE-SET,LS_Proxy,手动选择")) return config;
    const providers = Object.assign({}, config["rule-providers"]);
    const original = config.rules || [];
    const required = ["选择代理", "手动选择", "AI", "Google", "YouTube", "Microsoft", "Apple", "Global Media", "Game", "Steam", "直接连接"];
    if (!required.every(n => names.includes(n)) || !providers.LS_Proxy || !providers.LS_Direct ||
        !original.includes("RULE-SET,LS_Proxy,选择代理") || original[original.length-1] !== "MATCH,选择代理") {
        throw Error("Expected an unmodified ProxyRules Mihomo profile. Run this script once after conversion.");
    }
    const extra = [];
    const children = new Map();
    const rules = [];
    const choices = groups.find(g => g.name === "选择代理").proxies || [];
    function add(name, parent, domains) {
        if (names.includes(name) || (config.proxies || []).some(p => p.name === name)) throw Error("Duplicate group " + name);
        names.push(name);
        if (!names.slice(0,-1).includes(parent)) throw Error("Missing parent " + parent);
        const base = groups.concat(extra).find(g => g.name === parent);
        const options = [parent, "手动选择", "选择代理"].concat(choices, ["DIRECT"]);
        const group = {name, type:"select", proxies:options.filter((n,i) => options.indexOf(n) === i)};
        if (base && base.icon) group.icon = base.icon;
        extra.push(group);
        if (!children.has(parent)) children.set(parent, []);
        children.get(parent).push(group);
        if (domains) domains.split(" ").forEach(d => rules.push("DOMAIN-SUFFIX," + d + "," + name));
    }
    add("OpenAI", "AI", "chatgpt.com openai.com oaistatic.com oaiusercontent.com");
    add("OpenAI API", "OpenAI", "api.openai.com platform.openai.com");
    add("Claude", "AI", "claude.ai claude.com anthropic.com claudeusercontent.com");
    add("Claude API", "Claude", "api.anthropic.com console.anthropic.com platform.claude.com");
    add("Gemini", "AI", "gemini.google.com aistudio.google.com generativelanguage.googleapis.com");
    add("NotebookLM", "AI", "notebooklm.google.com notebooklm.google");
    add("Grok", "AI", "grok.com x.ai");
    add("Perplexity", "AI", "perplexity.ai pplx.ai");
    add("Microsoft Copilot", "AI", "copilot.microsoft.com copilot.cloud.microsoft");
    add("Cursor", "AI", "cursor.com cursor.sh cursorapi.com");
    add("Hugging Face", "AI", "huggingface.co hf.co huggingface.com");
    add("Ollama", "AI", "ollama.com ollama.ai");
    add("GitHub", "手动选择", "github.com github.io githubusercontent.com githubassets.com");
    add("GitHub Copilot", "GitHub", "githubcopilot.com copilot-proxy.githubusercontent.com");
    add("GitHub 下载", "GitHub", "objects.githubusercontent.com release-assets.githubusercontent.com codeload.github.com github-releases.githubusercontent.com");
    add("GitHub Raw", "GitHub", "raw.githubusercontent.com");
    add("GitLab", "手动选择", "gitlab.com gitlab.io gitlab-static.net");
    add("Docker", "手动选择", "docker.com docker.io dockerhub.com");
    add("Docker 镜像", "Docker", "registry-1.docker.io auth.docker.io production.cloudflare.docker.com");
    add("GHCR", "GitHub", "ghcr.io pkg-containers.githubusercontent.com");
    add("PyPI", "手动选择", "pypi.org pythonhosted.org");
    add("npm", "手动选择", "npmjs.org npmjs.com yarnpkg.com");
    add("Homebrew", "手动选择", "brew.sh");
    add("Cloudflare 控制台", "手动选择", "dash.cloudflare.com api.cloudflare.com developers.cloudflare.com");
    add("Tailscale", "手动选择", "tailscale.com");
    add("Discord", "手动选择", "discord.com discord.gg discordapp.com discordapp.net discord.media");
    add("X Twitter", "手动选择", "x.com twitter.com twimg.com t.co");
    add("Reddit", "手动选择", "reddit.com redd.it redditmedia.com redditstatic.com");
    add("Facebook", "手动选择", "facebook.com fbcdn.net fb.com");
    add("Instagram", "手动选择", "instagram.com cdninstagram.com");
    add("WhatsApp", "手动选择", "whatsapp.com whatsapp.net wa.me");
    add("Messenger", "手动选择", "messenger.com m.me");
    add("LINE", "手动选择", "line.me line-apps.com line-scdn.net");
    add("Signal", "手动选择", "signal.org signal.art");
    add("Slack", "手动选择", "slack.com slack-edge.com slack-msgs.com");
    add("Zoom", "手动选择", "zoom.us zoom.com zoomcdn.net");
    add("Notion", "手动选择", "notion.so notion.site notion.com notion-static.com");
    add("Dropbox", "手动选择", "dropbox.com dropboxapi.com dropboxusercontent.com");
    add("Google 搜索", "Google", "www.google.com encrypted.google.com search.google.com");
    add("Google Drive", "Google", "drive.google.com docs.google.com drive.usercontent.google.com googledrive.com");
    add("Gmail", "Google", "mail.google.com gmail.com googlemail.com gmail.googleapis.com");
    add("Google Play", "Google", "play.google.com play.googleapis.com play-lh.googleusercontent.com");
    add("Google Maps", "Google", "maps.google.com maps.googleapis.com maps.gstatic.com");
    add("Google Photos", "Google", "photos.google.com photoslibrary.googleapis.com");
    add("Google 翻译", "Google", "translate.google.com translate.googleapis.com");
    add("Google 登录", "Google", "accounts.google.com oauth2.googleapis.com");
    add("Google Cloud", "Google", "cloud.google.com cloudresourcemanager.googleapis.com");
    add("OneDrive", "Microsoft", "onedrive.com onedrive.live.com 1drv.com 1drv.ms");
    add("Bing", "Microsoft", "bing.com bing.net");
    add("Microsoft 365", "Microsoft", "office.com office.net office365.com microsoft365.com sharepoint.com");
    add("Outlook", "Microsoft", "outlook.com outlook.live.com outlook.office.com outlook.office365.com hotmail.com");
    add("Teams", "Microsoft", "teams.microsoft.com teams.live.com teams.cloud.microsoft");
    add("Azure", "Microsoft", "portal.azure.com management.azure.com azure.microsoft.com");
    add("Windows 更新", "Microsoft", "windowsupdate.com update.microsoft.com delivery.mp.microsoft.com");
    add("iCloud", "Apple", "icloud.com icloud.com.cn icloud-content.com");
    add("Apple 账户", "Apple", "account.apple.com appleid.apple.com idmsa.apple.com gsa.apple.com");
    add("Apple 更新", "Apple", "swscan.apple.com swdist.apple.com swdownload.apple.com swcdn.apple.com mesu.apple.com swquery.apple.com updates.cdn-apple.com");
    add("App Store", "Apple", "apps.apple.com appstore.com itunes.apple.com");
    add("Apple Music", "Apple", "music.apple.com applemusic.com audio-ssl.itunes.apple.com aod.itunes.apple.com");
    add("Apple TV", "Apple", "tv.apple.com tv.applemusic.com hls.itunes.apple.com play-edge.itunes.apple.com");
    add("Apple 开发者", "Apple", "developer.apple.com appstoreconnect.apple.com");
    add("YouTube Music", "YouTube", "music.youtube.com");
    add("YouTube 视频流", "YouTube", "googlevideo.com");
    add("YouTube 图片", "YouTube", "ytimg.com");
    add("Disney+", "Global Media", "disneyplus.com disney-plus.net dssott.com bamgrid.com");
    add("Prime Video", "Global Media", "primevideo.com amazonvideo.com aiv-cdn.net aiv-delivery.net");
    add("HBO Max", "Global Media", "hbomax.com max.com hbo.com hbomaxcdn.com");
    add("Hulu", "Global Media", "hulu.com huluim.com hulu.jp");
    add("Twitch", "Global Media", "twitch.tv twitchcdn.net ttvnw.net jtvnw.net");
    add("BBC iPlayer", "Global Media", "iplayer.bbc.co.uk bbciplayer.com");
    add("SoundCloud", "Global Media", "soundcloud.com sndcdn.com");
    add("TIDAL", "Global Media", "tidal.com tidalhifi.com");
    add("Xbox", "Game", "xbox.com xboxlive.com xboxservices.com");
    add("PlayStation", "Game", "playstation.com playstation.net playstationnetwork.com");
    add("Nintendo", "Game", "nintendo.com nintendo.net nintendo.co.jp");
    add("Epic", "Game", "epicgames.com epicgames.dev unrealengine.com");
    add("Battle.net", "Game", "battle.net blizzard.com blzstatic.com");
    add("EA", "Game", "ea.com origin.com");
    add("Ubisoft", "Game", "ubisoft.com ubi.com");
    add("Steam 商店", "Steam", "store.steampowered.com");
    add("Steam 社区", "Steam", "steamcommunity.com");
    add("Steam 下载", "Steam", "steamcontent.com steampipe.akamaized.net");
    add("Steam 国内下载", "直接连接", "steamchina.com dl.steam.clngaa.com dl.steam.ksyna.com st.dl.bscstorage.net");
    add("哔哩哔哩", "直接连接", "bilibili.com bilivideo.com hdslb.com b23.tv");
    add("115 网盘", "直接连接", "115.com 115cdn.com 115cdn.net");
    add("阿里云盘", "直接连接", "aliyundrive.com alipan.com");
    add("百度网盘", "直接连接", "pan.baidu.com pcs.baidu.com");
    add("网易云音乐", "直接连接", "music.163.com music.126.net");
    // Match child domains before their parent service, regardless of panel order.
    rules.sort((a,b) => b.split(",")[1].length - a.split(",")[1].length);
    rules.push("RULE-SET,YouTubeMusic,YouTube Music");
    for (const d of ["youtube.com","youtu.be","youtube-nocookie.com","youtubei.googleapis.com","youtube.googleapis.com"])
        rules.push("DOMAIN-SUFFIX," + d + ",YouTube");

    // Keep custom rules in order. Specific services must precede broad vendor sets.
    const before = {
        "RULE-SET,AI,AI": rules,
        "RULE-SET,Google,Google": ["RULE-SET,GoogleFCM,Google FCM"]
    };
    const skip = ["RULE-SET,GoogleFCM,Google FCM","RULE-SET,LS_Proxy,选择代理","MATCH,选择代理","GEOIP,CN,直接连接"];
    if (!Object.keys(before).every(r => original.includes(r)) || !original.includes(skip[0]) || !providers.YouTubeMusic) throw Error("Unsupported rule layout");
    const out = [];
    for (const r of original) {
        if (skip.includes(r) || r === "RULE-SET,YouTubeMusic,YouTube") continue;
        if (before[r]) out.push(...before[r]);
        out.push(r);
    }
    for (const file of ["gfw", "tld-not-cn"]) {
        const key = "PR_" + file;
        providers[key] = {type:"http", behavior:"domain", format:"yaml", interval:86400,
            url:"https://cdn.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/" + file + ".txt",
            path:"./ruleset/" + key + ".yaml"};
        out.push("RULE-SET," + key + ",手动选择");
    }
    out.push("RULE-SET,LS_Proxy,手动选择","GEOIP,CN,直接连接","MATCH,选择代理");
    // Use the manual exit unless the client restores a previous selection.
    const fallback = groups.find(g => g.name === "选择代理");
    fallback.proxies = ["手动选择"].concat(choices.filter(n => n !== "手动选择"));
    // Display child selectors directly after their parent.
    const panel = [];
    function append(group) {
        panel.push(group);
        for (const child of children.get(group.name) || []) append(child);
    }
    groups.forEach(append);
    config["proxy-groups"] = panel;
    config["rule-providers"] = providers;
    config.rules = out;
    return config;
}
