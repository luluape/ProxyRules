// Generated at (UTC): 2026-12-31T02:57:44Z

/*
Higanoneko 的 Substore 订阅转换脚本
https://github.com/luluape/ProxyRules

支持的传入参数：
- ipv6: 用于 full 或 dns 覆写中的 IPv6 设置（默认 true）
- full: 覆写完整配置字段（默认 false）
- dns: 覆写 DNS 与域名嗅探；false 时保留原配置（默认 true）
- threshold: 国家节点数量小于该值时不显示分组（默认 0）
*/

const DNS_BOOTSTRAP_LIST = ["223.5.5.5","223.6.6.6","119.29.29.29","2402:4e00::","1.1.1.1","2606:4700:4700::1111","8.8.8.8","2001:4860:4860::8888"];
const DNS_TEMPLATE = {"enable":true,"ipv6":true,"listen":"0.0.0.0:1053","enhanced-mode":"fake-ip","fake-ip-range":"198.18.0.1/16","fake-ip-range6":"2001:2::/64","default-nameserver":["223.5.5.5","223.6.6.6","119.29.29.29","2402:4e00::","1.1.1.1","2606:4700:4700::1111","8.8.8.8","2001:4860:4860::8888"],"direct-nameserver":["https://223.5.5.5/dns-query","https://doh.pub/dns-query"],"proxy-server-nameserver":["https://223.5.5.5/dns-query","https://doh.pub/dns-query"],"nameserver":["https://223.5.5.5/dns-query","https://cloudflare-dns.com/dns-query","https://dns.google/dns-query"],"fake-ip-filter":["*.lan","*.localdomain","*.example","*.invalid","*.localhost","*.test","*.local","*.home.arpa","time.*.com","time.*.gov","time.*.edu.cn","time.*.apple.com","time1.*.com","time2.*.com","time3.*.com","time4.*.com","time5.*.com","time6.*.com","time7.*.com","ntp.*.com","ntp1.*.com","ntp2.*.com","ntp3.*.com","ntp4.*.com","ntp5.*.com","ntp6.*.com","ntp7.*.com","*.time.edu.cn","*.ntp.org.cn","+.pool.ntp.org","time1.cloud.tencent.com","music.163.com","*.music.163.com","*.126.net","*.netease.com","musicapi.taihe.com","music.taihe.com","songsearch.kugou.com","trackercdn.kugou.com","*.kuwo.cn","api-jooxtt.sanook.com","api.joox.com","joox.com","*.tencent.com","*.qq.com","y.qq.com","*.y.qq.com","streamoc.music.tc.qq.com","mobileoc.music.tc.qq.com","isure.stream.qqmusic.qq.com","dl.stream.qqmusic.qq.com","aqqmusic.tc.qq.com","amobile.music.tc.qq.com","*.xiami.com","*.xiaomi.com","*.mi.com","*.music.migu.cn","music.migu.cn","*.msftconnecttest.com","*.msftncsi.com","msftconnecttest.com","msftncsi.com","localhost.ptlogin2.qq.com","localhost.sec.qq.com","+.srv.nintendo.net","+.stun.playstation.net","xbox.*.microsoft.com","+.battlenet.com.cn","+.wotgame.cn","+.wggames.cn","+.wowsgame.cn","+.wargaming.net","proxy.golang.org","stun.*.*","stun.*.*.*","stun.*.*.*.*","heartbeat.belkin.com","*.linksys.com","*.linksyssmartwifi.com","*.router.asus.com","mesu.apple.com","swscan.apple.com","swquery.apple.com","swdownload.apple.com","swcdn.apple.com","swdist.apple.com","lens.l.google.com","stun.l.google.com","+.nflxvideo.net","*.square-enix.com","*.finalfantasyxiv.com","*.ffxiv.com","*.direct","cable.auth.com","network-test.debian.org","detectportal.firefox.com","resolver1.opendns.com","*.xboxlive.com","global.turn.twilio.com","global.stun.twilio.com","app.yinxiang.com","injections.adguard.org","local.adguard.org","localhost.*.qq.com","localhost.*.weixin.qq.com","*.logon.battle.net","*.blzstatic.cn","*.mcdn.bilivideo.cn","*.cmpassport.com","id6.me","open.e.189.cn","opencloud.wostore.cn","id.mail.wo.cn","mdn.open.wo.cn","hmrz.wo.cn","nishub1.10010.com","enrichgw.10010.com","*.wosms.cn","*.jegotrip.com.cn","*.icitymobile.mobi","*.pingan.com.cn","*.cmbchina.com","*.10099.com.cn","*.microdone.cn"]};
const MIXED_PORT = 56365;
const FULL_CONFIG_DEFAULTS = {"allow-lan":true,"mode":"rule","unified-delay":true,"tcp-concurrent":true,"find-process-mode":"strict","log-level":"info","geodata-loader":"standard","external-controller":":9090","external-ui":"./dashboard","external-ui-url":"https://github.com/Zephyruso/zashboard/archive/refs/heads/gh-pages.zip","disable-keep-alive":true,"profile":{"store-selected":true},"geo-auto-update":true,"geo-update-interval":24};
const RULE_PROVIDERS = {"AI":{"type":"http","behavior":"classical","format":"yaml","interval":86400,"url":"https://raw.githubusercontent.com/dler-io/Rules/main/Clash/Provider/AI Suite.yaml","path":"./ruleset/AI.yaml"},"Telegram":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://ruleset.skk.moe/Clash/non_ip/telegram.txt","path":"./ruleset/Telegram.list"},"LS_TelegramIP":{"type":"http","behavior":"ipcidr","format":"yaml","interval":86400,"url":"https://raw.githubusercontent.com/luluape/ProxyRules/main/Rules/Mihomo/telegramcidr.yaml","path":"./ruleset/LS_TelegramIP.yaml"},"YouTube":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/YouTube/YouTube.list","path":"./ruleset/YouTube.list"},"YouTubeMusic":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/YouTubeMusic/YouTubeMusic.list","path":"./ruleset/YouTubeMusic.list"},"Netflix":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Netflix/Netflix.list","path":"./ruleset/Netflix.list"},"TikTok":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/TikTok/TikTok.list","path":"./ruleset/TikTok.list"},"Spotify":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Spotify/Spotify.list","path":"./ruleset/Spotify.list"},"Steam":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Steam/Steam.list","path":"./ruleset/Steam.list"},"Game":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Game/Game.list","path":"./ruleset/Game.list"},"E-Hentai":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/EHGallery/EHGallery.list","path":"./ruleset/E-Hentai.list"},"PornSite":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/luluape/CustomProxyRuleset/main/PornSite/PornSite.list","path":"./ruleset/PornSite.list"},"Stream_US":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://ruleset.skk.moe/Clash/non_ip/stream_us.txt","path":"./ruleset/Stream_US.list"},"Stream_TW":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://ruleset.skk.moe/Clash/non_ip/stream_tw.txt","path":"./ruleset/Stream_TW.list"},"Stream_JP":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://ruleset.skk.moe/Clash/non_ip/stream_jp.txt","path":"./ruleset/Stream_JP.list"},"Stream_Global":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://ruleset.skk.moe/Clash/non_ip/stream.txt","path":"./ruleset/Stream_Global.list"},"Apple":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Apple/Apple.list","path":"./ruleset/Apple.list"},"Microsoft":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Microsoft/Microsoft.list","path":"./ruleset/Microsoft.list"},"Google":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Google/Google.list","path":"./ruleset/Google.list"},"GoogleFCM":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/GoogleFCM/GoogleFCM.list","path":"./ruleset/Google FCM.list"},"SogouPrivacy":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://ruleset.skk.moe/Clash/non_ip/sogouinput.txt","path":"./ruleset/SogouInput.list"},"ADBlock":{"type":"http","behavior":"domain","format":"mrs","interval":86400,"url":"https://adrules.top/adrules-mihomo.mrs","path":"./ruleset/ADBlock.mrs"},"LocalNetwork":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://ruleset.skk.moe/Clash/non_ip/lan.txt","path":"./ruleset/LocalNetwork.list"},"LocalNetworkIP":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://ruleset.skk.moe/Clash/ip/lan.txt","path":"./ruleset/LocalNetworkIP.list"},"LS_LanCIDR":{"type":"http","behavior":"ipcidr","format":"yaml","interval":86400,"url":"https://raw.githubusercontent.com/luluape/ProxyRules/main/Rules/Mihomo/lancidr.yaml","path":"./ruleset/LS_LanCIDR.yaml"},"Furrybar":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/luluape/CustomProxyRuleset/main/Furrybar/Furrybar.list","path":"./ruleset/Furrybar.list"},"Playhorny":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/luluape/CustomProxyRuleset/main/Playhorny/Playhorny.list","path":"./ruleset/Playhorny.list"},"Nikke":{"type":"http","behavior":"classical","format":"text","interval":86400,"url":"https://raw.githubusercontent.com/luluape/CustomProxyRuleset/main/Nikke/Nikke.list","path":"./ruleset/Nikke.list"},"LS_Direct":{"type":"http","behavior":"domain","format":"yaml","interval":86400,"url":"https://raw.githubusercontent.com/luluape/ProxyRules/main/Rules/Mihomo/direct.yaml","path":"./ruleset/LS_Direct.yaml"},"LS_Proxy":{"type":"http","behavior":"domain","format":"yaml","interval":86400,"url":"https://raw.githubusercontent.com/luluape/ProxyRules/main/Rules/Mihomo/proxy.yaml","path":"./ruleset/LS_Proxy.yaml"}};
const BASE_RULES = ["RULE-SET,AI,AI","RULE-SET,Telegram,Telegram","RULE-SET,LS_TelegramIP,Telegram","RULE-SET,YouTube,YouTube","RULE-SET,YouTubeMusic,YouTube","RULE-SET,Netflix,Netflix","RULE-SET,TikTok,TikTok","RULE-SET,Spotify,Spotify","RULE-SET,Steam,Steam","RULE-SET,Game,Game","RULE-SET,E-Hentai,E-Hentai","RULE-SET,PornSite,PornSite","RULE-SET,Stream_US,US Media","RULE-SET,Stream_TW,Taiwan Media","RULE-SET,Stream_JP,Japan Media","RULE-SET,Stream_Global,Global Media","RULE-SET,Apple,Apple","RULE-SET,Microsoft,Microsoft","RULE-SET,Google,Google","RULE-SET,GoogleFCM,Google FCM","RULE-SET,SogouPrivacy,Sogou Privacy","RULE-SET,ADBlock,ADBlock","RULE-SET,LocalNetwork,DIRECT","RULE-SET,LocalNetworkIP,DIRECT","RULE-SET,LS_LanCIDR,DIRECT","RULE-SET,Furrybar,PornSite","RULE-SET,Playhorny,Game","RULE-SET,Nikke,Game","RULE-SET,LS_Direct,直接连接","RULE-SET,LS_Proxy,选择代理","GEOIP,CN,直接连接","MATCH,选择代理"];
const SNIFFER_CONFIG = {"skip-domain":["Mijia Cloud","dlg.io.mi.com","+.push.apple.com"],"sniff":{"HTTP":{"override-destination":true,"ports":[80,"8080-8880"]},"QUIC":{"ports":[443,8443]},"TLS":{"ports":[443,8443]}}};
const GEOX_URL = {"geoip":"https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip-lite.dat","geosite":"https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat","mmdb":"https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip.metadb","asn":"https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb"};
const POLICY_GROUPS = [{"name":"选择代理","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Proxy.png","type":"select","proxies":["$CountryGroups","手动选择","DIRECT"]},{"name":"手动选择","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Round_Robin_1.png","type":"select","include_all":true,"loon_filter":"ALL_Filter","exclude_dns_hijack":true},{"name":"AI","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/AI.png","type":"select","proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"Telegram","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Telegram.png","type":"select","proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"YouTube","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/YouTube.png","type":"select","proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"Netflix","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Netflix.png","type":"select","proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"Spotify","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Spotify.png","type":"select","proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"TikTok","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/TikTok.png","type":"select","proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"Steam","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Steam.png","type":"select","proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"Game","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Game.png","type":"select","proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"E-Hentai","icon":"https://cdn.jsdelivr.net/gh/luluape/CustomProxyRuleset@main/Icons/Ehentai.png","type":"select","proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"PornSite","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Pornhub.png","type":"select","proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"US Media","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/United_States.png","type":"select","proxies":["美国节点","选择代理","手动选择","直接连接"],"fallback_proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"Taiwan Media","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Taiwan.png","type":"select","proxies":["台湾节点","选择代理","手动选择","直接连接"],"fallback_proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"Japan Media","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Japan.png","type":"select","proxies":["日本节点","选择代理","手动选择","直接连接"],"fallback_proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"Global Media","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/DomesticMedia.png","type":"select","proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"Apple","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Apple.png","type":"select","proxies":["直接连接","选择代理","$CountryGroups","手动选择"]},{"name":"Microsoft","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Microsoft.png","type":"select","proxies":["直接连接","选择代理","$CountryGroups","手动选择"]},{"name":"Google","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Google_Search.png","type":"select","proxies":["选择代理","$CountryGroups","手动选择","直接连接"]},{"name":"Google FCM","icon":"https://cdn.jsdelivr.net/gh/luluape/CustomProxyRuleset@main/Icons/Firebase.png","type":"select","proxies":["Google","直接连接"]},{"name":"Sogou Privacy","icon":"https://cdn.jsdelivr.net/gh/luluape/CustomProxyRuleset@main/Icons/Sougou.png","type":"select","proxies":["直接连接","REJECT"]},{"name":"ADBlock","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/AdBlack.png","type":"select","proxies":["REJECT-DROP","REJECT","直接连接"]},{"name":"直接连接","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Direct.png","type":"select","proxies":["DIRECT","选择代理"]},{"name":"香港节点","icon":"https://testingcf.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Hong_Kong.png","type":"url-test","include_all":true,"filter":"(?i)香港|港|HK|hk|Hong Kong|HongKong|Hongkong|Hong kong|hongkong|hong kong|🇭🇰","url":"https://cp.cloudflare.com/generate_204","interval":60,"tolerance":20,"lazy":false,"country":"香港","loon_filter":"HK_Filter"},{"name":"台湾节点","icon":"https://testingcf.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Taiwan.png","type":"url-test","include_all":true,"filter":"(?i)台|新北|彰化|TW|Taiwan|TaiWan|Tai wan|Tai Wan|taiwan|tai wan|🇹🇼","url":"https://cp.cloudflare.com/generate_204","interval":60,"tolerance":20,"lazy":false,"country":"台湾","loon_filter":"TW_Filter"},{"name":"新加坡节点","icon":"https://testingcf.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Singapore.png","type":"url-test","include_all":true,"filter":"(?i)新加坡|坡|狮城|SG|Singapore|🇸🇬","url":"https://cp.cloudflare.com/generate_204","interval":60,"tolerance":20,"lazy":false,"country":"新加坡","loon_filter":"SG_Filter"},{"name":"日本节点","icon":"https://testingcf.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Japan.png","type":"url-test","include_all":true,"filter":"(?i)日本|川日|东京|大阪|泉日|埼玉|沪日|深日|JP|Japan|🇯🇵","url":"https://cp.cloudflare.com/generate_204","interval":60,"tolerance":20,"lazy":false,"country":"日本","loon_filter":"JP_Filter"},{"name":"美国节点","icon":"https://testingcf.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/United_States.png","type":"url-test","include_all":true,"filter":"(?i)美国|美|US|United States|🇺🇸","url":"https://cp.cloudflare.com/generate_204","interval":60,"tolerance":20,"lazy":false,"country":"美国","loon_filter":"US_Filter"},{"name":"其他节点","icon":"https://testingcf.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Global.png","type":"select","include_all":true,"exclude_filter":"$CountryPatterns","country":"其他","loon_filter":"Other_Filter","exclude_dns_hijack":true},{"name":"GLOBAL","icon":"https://cdn.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Global.png","type":"select","proxies":["选择代理","$CountryGroups","手动选择","直接连接"],"include_all":true,"mihomo_only":true},{"name":"Proxies","icon":"https://testingcf.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Proxy.png","type":"select","surge_only":true,"policy_path":"\u003cYour Node List Link Here\u003e"}];
const NODE_EXCLUDE_PATTERN = "(?i)家宽|家庭|家庭宽带|商宽|商业宽带|星链|Starlink|落地";

function parseBool(value) {
    if (typeof value === "boolean") return value;
    if (typeof value === "string") {
        return value.toLowerCase() === "true" || value === "1";
    }
    return false;
}

function parseNumber(value, defaultValue = 0) {
    if (value === null || typeof value === "undefined") {
        return defaultValue;
    }
    const parsed = parseInt(value, 10);
    return Number.isNaN(parsed) ? defaultValue : parsed;
}

function buildFeatureFlags(args) {
    const flags = {
        ipv6Enabled: true,
        fullConfig: false,
        dnsEnabled: true,
        countryThreshold: 0,
    };

    if (args && Object.prototype.hasOwnProperty.call(args, "ipv6")) {
        flags.ipv6Enabled = parseBool(args.ipv6);
    }
    if (args && Object.prototype.hasOwnProperty.call(args, "full")) {
        flags.fullConfig = parseBool(args.full);
    }
    if (args && Object.prototype.hasOwnProperty.call(args, "dns")) {
        flags.dnsEnabled = parseBool(args.dns);
    }
    if (args && Object.prototype.hasOwnProperty.call(args, "threshold")) {
        flags.countryThreshold = parseNumber(args.threshold, 0);
    }

    return flags;
}

const rawArgs = typeof $arguments !== "undefined" ? $arguments : {};
const {
    ipv6Enabled,
    fullConfig,
    dnsEnabled,
    countryThreshold,
} = buildFeatureFlags(rawArgs);

function stripInlineFlag(pattern) {
    return String(pattern || "").replace(/^\(\?i\)/, "");
}

const COUNTRY_GROUPS = POLICY_GROUPS.filter((group) => group.country && group.country !== "其他");
const OTHER_GROUP = POLICY_GROUPS.find((group) => group.country === "其他");
const countryPatternMap = Object.fromEntries(
    COUNTRY_GROUPS.map((group) => [group.name, new RegExp(stripInlineFlag(group.filter), "i")])
);
const excludeRegex = new RegExp(stripInlineFlag(NODE_EXCLUDE_PATTERN), "i");

function buildCountryInventory(proxies, threshold) {
    const counts = Object.create(null);
    let otherCount = 0;

    for (const proxy of proxies) {
        const name = proxy && proxy.name ? proxy.name : "";
        if (excludeRegex.test(name)) {
            continue;
        }

        let matched = false;
        for (const group of COUNTRY_GROUPS) {
            if (countryPatternMap[group.name].test(name)) {
                counts[group.name] = (counts[group.name] || 0) + 1;
                matched = true;
                break;
            }
        }

        if (!matched) {
            otherCount += 1;
        }
    }

    const countries = COUNTRY_GROUPS
        .map((group) => ({
            name: group.name,
            count: counts[group.name] || 0,
        }))
        .filter((country) => country.count > 0 && country.count >= threshold);

    return {
        countries,
        names: countries.map((group) => group.name),
        hasOther: otherCount > 0,
    };
}

function expandProxies(proxies, context) {
    return proxies.flatMap((name) => {
        if (name === "$CountryGroups") return context.countryGroupNames;
        if (context.allCountryGroups.has(name) && !context.availableGroups.has(name)) return [];
        return [name];
    });
}

function buildPolicyGroup(spec, context) {
    const hasMissingCountry = (spec.proxies || []).some((name) =>
        context.allCountryGroups.has(name) && !context.availableGroups.has(name)
    );
    const references = hasMissingCountry && spec.fallback_proxies && spec.fallback_proxies.length
        ? spec.fallback_proxies
        : (spec.proxies || []);
    const proxies = expandProxies(references, context);
    const group = { name: spec.name, icon: spec.icon, type: spec.type };
    if (spec.include_all) group["include-all"] = true;
    if (spec.filter) group.filter = spec.filter;
    if (spec.exclude_filter) {
        group["exclude-filter"] = spec.exclude_filter === "$CountryPatterns"
            ? context.countryExcludePattern
            : spec.exclude_filter;
    }
    if (spec.url) group.url = spec.url;
    if (spec.interval) group.interval = spec.interval;
    if (spec.tolerance) group.tolerance = spec.tolerance;
    if (Object.prototype.hasOwnProperty.call(spec, "lazy")) group.lazy = spec.lazy;
    if (proxies.length) group.proxies = proxies;
    return group;
}

function buildDnsConfig(ipv6Enabled) {
    const defaultNameserver = DNS_BOOTSTRAP_LIST.filter((dns) => ipv6Enabled || !String(dns).includes(":"));
    return {
        ...DNS_TEMPLATE,
        ipv6: ipv6Enabled,
        "default-nameserver": defaultNameserver,
    };
}

function main(config) {
    const proxies = config && Array.isArray(config.proxies) ? config.proxies : [];
    const resultConfig = { ...(config || {}), proxies };

    const countryInventory = buildCountryInventory(proxies, countryThreshold);
    const countryGroupNames = countryInventory.names.concat(
        countryInventory.hasOther && OTHER_GROUP ? [OTHER_GROUP.name] : []
    );
    const context = {
        countryGroupNames,
        availableGroups: new Set(countryGroupNames),
        allCountryGroups: new Set(POLICY_GROUPS.filter((group) => group.country).map((group) => group.name)),
        countryExcludePattern: `(?i)${COUNTRY_GROUPS.map((group) => stripInlineFlag(group.filter)).join("|")}`,
    };

    const proxyGroups = POLICY_GROUPS
        .filter((spec) => !spec.surge_only && (!spec.country || context.availableGroups.has(spec.name)))
        .map((spec) => buildPolicyGroup(spec, context));

    if (fullConfig) {
        Object.assign(resultConfig, FULL_CONFIG_DEFAULTS, {
            "mixed-port": MIXED_PORT,
            ipv6: ipv6Enabled,
        });
    }

    Object.assign(resultConfig, {
        "proxy-groups": proxyGroups,
        "rule-providers": RULE_PROVIDERS,
        rules: [...BASE_RULES],
        "geodata-mode": true,
        "geox-url": GEOX_URL,
        ...(dnsEnabled ? {
            sniffer: SNIFFER_CONFIG,
            dns: buildDnsConfig(ipv6Enabled),
        } : {}),
    });

    return applyVergeRouting(resultConfig);
}

// Standard ProxyRules Mihomo profile. Keep generated and live selectors identical.
function applyVergeRouting(config) {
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
