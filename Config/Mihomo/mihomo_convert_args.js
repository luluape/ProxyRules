// Generated at (UTC): 2026-12-31T00:21:42Z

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

// Clash Verge Rev • ProxyRules Mihomo • run after subscription conversion.
// Switch via the first selector. Both rule sets stay loaded.
function applyVergeRouting(config) {
    const groups = config["proxy-groups"] || [];
    const names = groups.map(g => g.name);
    if (names[0] === "分流模式" && config.rules && config.rules.includes("MATCH,分流模式")) return config;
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
    add("通用代理", "手动选择");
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
    add("GitHub", "通用代理", "github.com github.io githubusercontent.com githubassets.com");
    add("GitHub Copilot", "GitHub", "githubcopilot.com copilot-proxy.githubusercontent.com");
    add("GitHub 下载", "GitHub", "objects.githubusercontent.com release-assets.githubusercontent.com codeload.github.com github-releases.githubusercontent.com");
    add("GitHub Raw", "GitHub", "raw.githubusercontent.com");
    add("GitLab", "通用代理", "gitlab.com gitlab.io gitlab-static.net");
    add("Docker", "通用代理", "docker.com docker.io dockerhub.com");
    add("Docker 镜像", "Docker", "registry-1.docker.io auth.docker.io production.cloudflare.docker.com");
    add("GHCR", "GitHub", "ghcr.io pkg-containers.githubusercontent.com");
    add("PyPI", "通用代理", "pypi.org pythonhosted.org");
    add("npm", "通用代理", "npmjs.org npmjs.com yarnpkg.com");
    add("Homebrew", "通用代理", "brew.sh");
    add("Cloudflare 控制台", "通用代理", "dash.cloudflare.com api.cloudflare.com developers.cloudflare.com");
    add("Tailscale", "通用代理", "tailscale.com");
    add("Discord", "通用代理", "discord.com discord.gg discordapp.com discordapp.net discord.media");
    add("X Twitter", "通用代理", "x.com twitter.com twimg.com t.co");
    add("Reddit", "通用代理", "reddit.com redd.it redditmedia.com redditstatic.com");
    add("Facebook", "通用代理", "facebook.com fbcdn.net fb.com");
    add("Instagram", "通用代理", "instagram.com cdninstagram.com");
    add("WhatsApp", "通用代理", "whatsapp.com whatsapp.net wa.me");
    add("Messenger", "通用代理", "messenger.com m.me");
    add("LINE", "通用代理", "line.me line-apps.com line-scdn.net");
    add("Signal", "通用代理", "signal.org signal.art");
    add("Slack", "通用代理", "slack.com slack-edge.com slack-msgs.com");
    add("Zoom", "通用代理", "zoom.us zoom.com zoomcdn.net");
    add("Notion", "通用代理", "notion.so notion.site notion.com notion-static.com");
    add("Dropbox", "通用代理", "dropbox.com dropboxapi.com dropboxusercontent.com");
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
        out.push("RULE-SET," + key + ",通用代理");
    }
    // A single live selector controls both the proxy-only list and fallback.
    out.push("RULE-SET,LS_Proxy,分流模式","GEOIP,CN,直接连接","MATCH,分流模式");
    const modes = [
        {name:"分流模式", type:"select", proxies:["黑名单模式","白名单模式"]},
        {name:"黑名单模式", type:"select", hidden:true, proxies:["DIRECT"]},
        {name:"白名单模式", type:"select", hidden:true, proxies:["通用代理"]}
    ];
    for (const g of modes) {
        if (names.includes(g.name) || (config.proxies || []).some(p => p.name === g.name))
            throw Error("Duplicate group " + g.name);
    }
    // Display child selectors directly after their parent.
    const panel = [modes[0]];
    function append(group) {
        panel.push(group);
        for (const child of children.get(group.name) || []) append(child);
    }
    groups.forEach(append);
    config["proxy-groups"] = panel.concat(modes.slice(1));
    config["rule-providers"] = providers;
    config.rules = out;
    return config;
}
