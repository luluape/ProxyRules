// Standard ProxyRules Mihomo profile. Keep generated and live selectors identical.
function main(config) {
    const input = config.rules || [];
    const existing = input.includes("RULE-SET,Threat,恶意网站") && input.includes("RULE-SET,LS_Proxy,手动选择");
    const start = input.indexOf("RULE-SET,AI,AI");
    if (!existing && (start < 0 || input[input.length-1] !== "MATCH,选择代理" ||
        !input.includes("RULE-SET,LS_Proxy,选择代理"))) throw Error("Expected a fresh ProxyRules base profile");

    const manual = "手动选择", direct = "直接连接", fallback = "选择代理";
    const icon = id => ["Firebase","Sougou","Ehentai"].includes(id)
        ? "https://cdn.jsdelivr.net/gh/luluape/CustomProxyRuleset@main/Icons/" + id + ".png"
        : "https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/" + id + ".png";
    const select = (name,id,proxies) => ({name,icon:icon(id),type:"select",proxies});
    const probe = {url:"https://cp.cloudflare.com/generate_204",interval:300,lazy:true};
    const all = {"include-all":true};
    const excluded = typeof NODE_EXCLUDE_PATTERN === "string" ? NODE_EXCLUDE_PATTERN :
        "(?i)家宽|家庭|家庭宽带|商宽|商业宽带|星链|Starlink|落地";
    const eligible = Object.assign({},all,{"exclude-filter":excluded});
    const test = (name,id) => Object.assign({name,icon:icon(id),type:"url-test",tolerance:30},probe,eligible);
    const regions = [
        ["香港","Hong_Kong","香港|Hong ?Kong|🇭🇰","HK"],
        ["台湾","Taiwan","台湾|台灣|台湾省|台北|Taiwan|Taipei|🇹🇼","TW"],
        ["新加坡","Singapore","新加坡|狮城|Singapore|🇸🇬","SG"],
        ["日本","Japan","日本|东京|大阪|Japan|Tokyo|Osaka|🇯🇵","JP"],
        ["美国","United_States","美国|美國|洛杉矶|United States|America|🇺🇸","US|USA"],
        ["韩国","Korea","韩国|韓國|首尔|Korea|Seoul|🇰🇷","KR"],
        ["英国","United_Kingdom","英国|英國|伦敦|London|United Kingdom|Britain|🇬🇧","UK|GB"],
        ["德国","Germany","德国|德國|法兰克福|Germany|Frankfurt|🇩🇪","DE"]
    ].map(([name,id,pattern,code]) => [name+"节点",id,pattern+"|(^|[^a-z])("+code+")([^a-z]|$)"]);
    const unknown = !config.proxies || !config.proxies.length || Object.keys(config["proxy-providers"] || {}).length > 0;
    const threshold = typeof countryThreshold === "number" ? Math.max(1,countryThreshold) : 1;
    const skip = new RegExp(excluded.replace(/^\(\?i\)/,""),"i");
    const nodes = (config.proxies || []).map(p=>p.name).filter(n=>n && !skip.test(n));
    const available = regions.filter(r=>unknown || nodes.filter(n=>new RegExp(r[2],"i").test(n)).length>=threshold);
    const areas = available.map(([name,id,pattern]) => Object.assign(test(name,id),{filter:"(?i)"+pattern}));
    const matched = available.map(r=>r[2]).join("|");
    if (unknown || nodes.some(n=>!matched || !new RegExp(matched,"i").test(n))) {
        areas.push({name:"其他节点",icon:icon("Global"),type:"select","include-all":true,
            "exclude-filter":excluded+(matched?"|"+matched:"")});
    }
    const automatic = unknown || nodes.length ? [
        test("自动选择","Auto"),
        Object.assign({name:"故障转移",icon:icon("Available"),type:"fallback"},probe,eligible)
    ] : [];
    const exits = [manual].concat(automatic.map(g=>g.name),areas.map(g=>g.name),"DIRECT");
    const panel = [select(fallback,"Proxy",exits),
        {name:manual,icon:icon("Round_Robin_1"),type:"select","include-all":true},
        select(direct,"Direct",["DIRECT",fallback,manual])].concat(automatic);
    const services = [
        ["AI 服务","AI","M","chatgpt.com openai.com oaistatic.com oaiusercontent.com claude.ai claude.com claudeusercontent.com anthropic.com gemini.google.com aistudio.google.com generativelanguage.googleapis.com notebooklm.google.com notebooklm.google grok.com x.ai perplexity.ai pplx.ai copilot.microsoft.com copilot.cloud.microsoft githubcopilot.com copilot-proxy.githubusercontent.com cursor.com cursor.sh cursorapi.com"],
        ["AI 模型","Lab","M","huggingface.co hf.co huggingface.com ollama.com ollama.ai civitai.com civitai.green modelscope.ai"],
        ["开发平台","GitHub","M","github.com github.io githubusercontent.com githubassets.com gitlab.com gitlab.io gitlab-static.net bitbucket.org stackoverflow.com stackexchange.com"],
        ["容器镜像","Stack","M","docker.io docker.com dockerhub.com ghcr.io pkg-containers.githubusercontent.com quay.io registry.k8s.io k8s.gcr.io gcr.io public.ecr.aws mcr.microsoft.com"],
        ["软件仓库","Puzzle","M","brew.sh npmjs.org npmjs.com yarnpkg.com pypi.org pythonhosted.org anaconda.org anaconda.com conda.io maven.org nuget.org crates.io rubygems.org proxy.golang.org"],
        ["云计算","Azure","M","aws.amazon.com console.aws.amazon.com portal.azure.com management.azure.com azure.microsoft.com cloud.google.com digitalocean.com"],
        ["网络基础设施","Cloudflare","M","dash.cloudflare.com api.cloudflare.com developers.cloudflare.com manage.fastly.com control.akamai.com"],
        ["Google 服务","Google_Search","M","google.com gmail.com googlemail.com googledrive.com"],
        ["Apple 服务","Apple","D","apple.com icloud.com icloud.com.cn icloud-content.com cdn-apple.com applemusic.com appstore.com"],
        ["Microsoft 服务","Microsoft","D","microsoft.com bing.com bing.net onedrive.com onedrive.live.com 1drv.com 1drv.ms windowsupdate.com office.com office.net office365.com microsoft365.com sharepoint.com outlook.com outlook.live.com hotmail.com"],
        ["办公协作","Notion","M","slack.com slack-edge.com slack-msgs.com notion.so notion.site notion.com notion-static.com zoom.us zoom.com zoomcdn.net trello.com figma.com teams.microsoft.com teams.live.com teams.cloud.microsoft"],
        ["学术科研","Scholar","M","arxiv.org nature.com science.org ieee.org researchgate.net scholar.google.com pubmed.ncbi.nlm.nih.gov doi.org"],
        ["即时通信","Telegram","M","telegram.org t.me whatsapp.com whatsapp.net wa.me signal.org signal.art line.me line-apps.com line-scdn.net messenger.com m.me"],
        ["社交媒体","Twitter","M","x.com twitter.com twimg.com t.co facebook.com fbcdn.net fb.com instagram.com cdninstagram.com threads.net threads.com"],
        ["社区论坛","Discord","M","reddit.com redd.it redditmedia.com redditstatic.com discord.com discord.gg discordapp.com discordapp.net discord.media quora.com v2ex.com linux.do"],
        ["邮件服务","Mail","M","proton.me protonmail.com protonmail.ch fastmail.com mail.yahoo.com"],
        ["消息推送","Firebase","D","push.apple.com push-apple.com mtalk.google.com fcm.googleapis.com fcmregistrations.googleapis.com"],
        ["视频平台","YouTube","M","youtube.com youtu.be youtube-nocookie.com googlevideo.com ytimg.com youtubei.googleapis.com youtube.googleapis.com vimeo.com vimeocdn.com dailymotion.com dmcdn.net"],
        ["国际流媒体","Netflix","M","netflix.com nflxvideo.net disneyplus.com disney-plus.net dssott.com bamgrid.com primevideo.com amazonvideo.com aiv-cdn.net aiv-delivery.net hbomax.com max.com hbo.com hbomaxcdn.com hulu.com huluim.com iplayer.bbc.co.uk bbciplayer.com"],
        ["港台媒体","Taiwan","M","gamer.com.tw mytvsuper.com viu.tv kktv.me"],
        ["日本媒体","Japan","M","abema.tv tver.jp dmm.com nicovideo.jp hulu.jp"],
        ["国内媒体","DomesticMedia","D","bilibili.com bilivideo.com hdslb.com b23.tv v.qq.com iqiyi.com qiyi.com youku.com"],
        ["音乐服务","Spotify","M","spotify.com scdn.co tidal.com tidalhifi.com soundcloud.com sndcdn.com deezer.com"],
        ["直播平台","Twitch","M","twitch.tv twitchcdn.net ttvnw.net jtvnw.net kick.com"],
        ["短视频","TikTok","M","tiktok.com tiktokcdn.com likee.video kwai.com"],
        ["游戏平台","Game","M","steampowered.com steamcommunity.com steamcontent.com steamchina.com steampipe.akamaized.net dl.steam.clngaa.com dl.steam.ksyna.com st.dl.bscstorage.net epicgames.com epicgames.dev xbox.com xboxlive.com xboxservices.com playstation.com playstation.net playstationnetwork.com nintendo.com nintendo.net nintendo.co.jp battle.net blizzard.com blzstatic.com ea.com origin.com ubisoft.com ubi.com"],
        ["成人媒体","Ehentai","M","e-hentai.org exhentai.org"],
        ["国际网盘","Google_Drive","M","dropbox.com dropboxapi.com dropboxusercontent.com mega.nz mega.io box.com mediafire.com"],
        ["国内网盘","Alibaba","D","115.com 115cdn.com 115cdn.net aliyundrive.com alipan.com pan.baidu.com pcs.baidu.com pan.quark.cn"],
        ["下载服务","Download","M","sourceforge.net fosshub.com download.mozilla.org downloads.sourceforge.net"],
        ["BT/PT 下载","Loop","D","opentrackr.org tracker.openbittorrent.com tracker.torrent.eu.org tracker.opentrackr.org"],
        ["远程访问","Find_My","D","tailscale.com tailscale.io zerotier.com rustdesk.com"],
        ["网络测速","Speedtest","D","speedtest.net speedtestcustom.com speed.cloudflare.com ipinfo.io ip.sb ifconfig.me"],
        ["DNS 服务","Server","D","dns.google cloudflare-dns.com dns.quad9.net dns.alidns.com doh.pub dns.adguard-dns.com"],
        ["身份认证","SSL","M","auth0.com okta.com okta-emea.com duo.com"],
        ["系统服务","Windows","D","deb.debian.org security.debian.org archive.ubuntu.com security.ubuntu.com mirrors.fedoraproject.org dl-cdn.alpinelinux.org download.proxmox.com enterprise.proxmox.com"],
        ["新闻资讯","Apple_News","M","bbc.com bbc.co.uk reuters.com cnn.com nytimes.com apnews.com"],
        ["海外购物","Amazon","M","amazon.com amazon.co.jp ebay.com aliexpress.com"],
        ["金融支付","PayPal","M","paypal.com paypalobjects.com stripe.com stripe.network wise.com"],
        ["数字资产","Cryptocurrency","M","binance.com okx.com coinbase.com"],
        ["在线教育","Bookpedia","M","coursera.org udemy.com edx.org khanacademy.org"],
        ["地图出行","World_Map","M","openstreetmap.org uber.com booking.com airbnb.com"],
        ["广告拦截","AdBlack","R",""],
        ["隐私保护","Sougou","R","data.mistat.xiaomi.com telemetry.microsoft.com vortex.data.microsoft.com"],
        ["恶意网站","Blackhole","R",""],
        ["追踪统计","Filter","R","google-analytics.com analytics.google.com app-measurement.com mixpanel.com api.segment.io hotjar.com"],
        ["局域网络","Domestic","D","local lan home.arpa"]
    ];
    const suffixes = [];
    for (const [name,id,policy,domains] of services) {
        const first = policy==="R"?"REJECT":policy==="D"?direct:manual;
        const options = [first,fallback].concat(exits,direct,policy==="R"?["REJECT-DROP"]:[]);
        panel.push(select(name,id,options.filter((v,i)=>options.indexOf(v)===i)));
        if (domains) for (const d of domains.split(" ")) suffixes.push([d,name]);
    }
    // Verge and Sub-Store may prepend rules AFTER conversion. Keep old targets resolvable.
    const legacy = {
        "AI": "AI 服务",
        "Telegram": "即时通信",
        "YouTube": "视频平台",
        "Netflix": "国际流媒体",
        "Spotify": "音乐服务",
        "TikTok": "短视频",
        "Steam": "游戏平台",
        "Game": "游戏平台",
        "E-Hentai": "成人媒体",
        "PornSite": "成人媒体",
        "US Media": "国际流媒体",
        "Taiwan Media": "港台媒体",
        "Japan Media": "日本媒体",
        "Global Media": "国际流媒体",
        "Apple": "Apple 服务",
        "Microsoft": "Microsoft 服务",
        "Google": "Google 服务",
        "Google FCM": "消息推送",
        "Sogou Privacy": "隐私保护",
        "ADBlock": "广告拦截"
    };
    const legacyIcons = {"AI": "AI", "Telegram": "Telegram", "YouTube": "YouTube", "Netflix": "Netflix", "Spotify": "Spotify", "TikTok": "TikTok", "Steam": "Steam", "Game": "Game", "E-Hentai": "Ehentai", "PornSite": "Pornhub", "US Media": "United_States", "Taiwan Media": "Taiwan", "Japan Media": "Japan", "Global Media": "DomesticMedia", "Apple": "Apple", "Microsoft": "Microsoft", "Google": "Google_Search", "Google FCM": "Firebase", "Sogou Privacy": "Sougou", "ADBlock": "AdBlack"};
    const regionIcon = id => icon(id).replace("://cdn.","://testingcf.");
    for (const g of areas) g.icon = g.icon.replace("://cdn.","://testingcf.");
    if (existing) {
        // Refresh even when a previous conversion already installed the routing rules.
        const icons = new Map(panel.map(g=>[g.name,g.icon]));
        for (const [name,id] of regions) icons.set(name,regionIcon(id));
        icons.set("其他节点",regionIcon("Global"));
        icons.set("自动选择",icon("Auto"));
        icons.set("故障转移",icon("Available"));
        for (const name of Object.keys(legacyIcons)) icons.set(name,icon(legacyIcons[name]));
        for (const g of config["proxy-groups"] || []) if (icons.has(g.name)) g.icon=icons.get(g.name);
        return config;
    }
    const occupied = new Set((config.proxies || []).map(p=>p.name));
    const aliases = Object.keys(legacy).filter(name=>!occupied.has(name)).map(name=>({
        name, type:"select", icon:icon(legacyIcons[name]), hidden:true, proxies:[legacy[name]]
    }));
    config["proxy-groups"] = panel.concat(areas,aliases);
    const providers = Object.assign({},config["rule-providers"]);
    function remote(name,url,behavior,format) {
        providers[name]={type:"http",url,behavior,format,interval:86400,path:"./ruleset/"+name+"."+format};
    }
    for (const name of ["BiliBili","Speedtest","GlobalScholar"])
        remote(name,"https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/"+name+"/"+name+".yaml","classical","yaml");
    remote("Threat","https://raw.githubusercontent.com/hagezi/dns-blocklists/main/wildcard/tif.mini-onlydomains.txt","domain","text");
    for (const file of ["gfw","tld-not-cn"])
        remote("PR_"+file,"https://cdn.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/"+file+".txt","domain","yaml");
    const bindings = [
        ["LocalNetwork","局域网络"],
        ["LocalNetworkIP","局域网络"],
        ["LS_LanCIDR","局域网络"],
        ["Threat","恶意网站"],
        ["SogouPrivacy","隐私保护"],
        ["ADBlock","广告拦截"],
        ["GoogleFCM","消息推送"],
        ["YouTubeMusic","视频平台"],
        ["YouTube","视频平台"],
        ["AI","AI 服务"],
        ["Telegram","即时通信"],
        ["LS_TelegramIP","即时通信"],
        ["Netflix","国际流媒体"],
        ["TikTok","短视频"],
        ["Spotify","音乐服务"],
        ["Steam","游戏平台"],
        ["Game","游戏平台"],
        ["E-Hentai","成人媒体"],
        ["PornSite","成人媒体"],
        ["BiliBili","国内媒体"],
        ["Speedtest","网络测速"],
        ["GlobalScholar","学术科研"],
        ["Stream_TW","港台媒体"],
        ["Stream_JP","日本媒体"],
        ["Stream_US","国际流媒体"],
        ["Stream_Global","国际流媒体"],
        ["Apple","Apple 服务"],
        ["Microsoft","Microsoft 服务"],
        ["Google","Google 服务"],
        ["Furrybar","成人媒体"],
        ["Playhorny","游戏平台"],
        ["Nikke","游戏平台"],
        ["LS_Direct","直接连接"],
        ["PR_gfw","手动选择"],
        ["PR_tld-not-cn","手动选择"],
        ["LS_Proxy","手动选择"]
    ];
    const rules = input.slice(0,start);
    for (const [key,target] of bindings) {
        if (!providers[key]) throw Error("Missing rule provider "+key);
        if (key==="SogouPrivacy") {
            for (const [d,group] of suffixes) if (["追踪统计","隐私保护"].includes(group)) rules.push("DOMAIN-SUFFIX,"+d+","+group);
        }
        if (key==="GoogleFCM") {
            for (const app of ["qbittorrent","qbittorrent-nox","qbittorrent.exe","Transmission","transmission-daemon","deluged"])
                rules.push("PROCESS-NAME,"+app+",BT/PT 下载");
            // Specific subdomains (e.g. AWS console) precede vendor-wide matches.
            suffixes.sort((a,b)=>b[0].length-a[0].length);
            for (const [d,group] of suffixes) if (!["追踪统计","隐私保护"].includes(group)) rules.push("DOMAIN-SUFFIX,"+d+","+group);
        }
        const flag = ["LocalNetworkIP","LS_LanCIDR","LS_TelegramIP"].includes(key)?",no-resolve":"";
        rules.push("RULE-SET,"+key+","+target+flag);
    }
    config.rules = rules.concat("GEOIP,CN,"+direct,"MATCH,"+fallback);
    config["rule-providers"]=providers;
    return config;
}
