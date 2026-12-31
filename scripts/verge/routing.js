// Clash Verge Rev • ProxyRules Mihomo • run after subscription conversion.
// Change black to white and reload the profile to switch modes.
const ROUTING_MODE = "black";

function main(config) {
    return applyRouting(config, ROUTING_MODE);
}

function applyRouting(config, mode) {
    if (mode !== "black" && mode !== "white") throw Error("Use black or white");
    const groups = config["proxy-groups"] || [];
    const names = groups.map(g => g.name);
    const providers = Object.assign({}, config["rule-providers"]);
    const original = config.rules || [];
    const required = ["选择代理", "手动选择", "AI", "Google", "YouTube", "Microsoft", "Apple", "Global Media", "Game"];
    if (!required.every(n => names.includes(n)) || !providers.LS_Proxy || !providers.LS_Direct ||
        !original.includes("RULE-SET,LS_Proxy,选择代理") || original[original.length-1] !== "MATCH,选择代理") {
        throw Error("Expected an unmodified ProxyRules Mihomo profile. Run this script once after conversion.");
    }
    const extra = [];
    const rules = [];
    const choices = groups.find(g => g.name === "选择代理").proxies || [];
    function add(name, parent, domains) {
        if (names.includes(name) || (config.proxies || []).some(p => p.name === name)) throw Error("Duplicate group " + name);
        names.push(name);
        const base = groups.find(g => g.name === parent);
        const options = [parent, "手动选择", "选择代理"].concat(choices, ["DIRECT"]);
        const group = {name, type:"select", proxies:options.filter((n,i) => options.indexOf(n) === i)};
        if (base && base.icon) group.icon = base.icon;
        extra.push(group);
        if (domains) domains.split(" ").forEach(d => rules.push("DOMAIN-SUFFIX," + d + "," + name));
    }
    add("通用代理", "手动选择");
    add("OpenAI", "AI", "chatgpt.com openai.com oaistatic.com oaiusercontent.com");
    add("Claude", "AI", "claude.ai claude.com anthropic.com claudeusercontent.com");
    add("Gemini", "AI", "gemini.google.com aistudio.google.com generativelanguage.googleapis.com");
    add("GitHub", "通用代理", "github.com github.io githubusercontent.com githubassets.com githubcopilot.com ghcr.io");
    add("Docker", "通用代理", "docker.com docker.io dockerhub.com");
    add("OneDrive", "Microsoft", "onedrive.com onedrive.live.com 1drv.com 1drv.ms");
    add("Bing", "Microsoft", "bing.com bing.net");
    add("iCloud", "Apple", "icloud.com icloud.com.cn icloud-content.com");
    add("YouTube Music", "YouTube", "music.youtube.com");
    add("Disney+", "Global Media", "disneyplus.com disney-plus.net dssott.com bamgrid.com");
    add("Discord", "通用代理", "discord.com discord.gg discordapp.com discordapp.net discord.media");
    add("X Twitter", "通用代理", "x.com twitter.com twimg.com t.co");
    add("Reddit", "通用代理", "reddit.com redd.it redditmedia.com redditstatic.com");
    add("Xbox", "Game", "xbox.com xboxlive.com xboxservices.com");
    rules.push("RULE-SET,YouTubeMusic,YouTube Music");
    for (const d of ["youtube.com","youtu.be","youtube-nocookie.com","googlevideo.com","ytimg.com","youtubei.googleapis.com","youtube.googleapis.com"])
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
    if (mode === "black") {
        for (const file of ["gfw", "tld-not-cn"]) {
            const key = "PR_" + file;
            providers[key] = {type:"http", behavior:"domain", format:"yaml", interval:86400,
                url:"https://cdn.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/" + file + ".txt",
                path:"./ruleset/" + key + ".yaml"};
            out.push("RULE-SET," + key + ",通用代理");
        }
        out.push("MATCH,DIRECT");
    } else {
        out.push("RULE-SET,LS_Proxy,通用代理","GEOIP,CN,直接连接","MATCH,通用代理");
    }
    config["proxy-groups"] = groups.slice(0,2).concat(extra, groups.slice(2));
    config["rule-providers"] = providers;
    config.rules = out;
    return config;
}
