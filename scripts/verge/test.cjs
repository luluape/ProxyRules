const fs = require("fs"), vm = require("vm"), assert = require("node:assert/strict");
const source = fs.readFileSync(process.argv[2],"utf8");
const overlay = fs.readFileSync(process.argv[3],"utf8");
const all = ["香港 01","台湾 02","SG-01","日本 01","🇺🇸 US","KR 01","UK-01","德国 01","直布罗陀"];
function render(names, threshold=0) {
    const ctx = {$arguments:{dns:true,threshold},config:{proxies:names.map(name=>({name}))}};
    const result = vm.runInNewContext(source+"\nmain(config)",ctx);
    const before = JSON.stringify(result);
    assert.equal(JSON.stringify(vm.runInNewContext(overlay+"\nmain(config)",{config:result})),before);
    const stale=JSON.parse(before);
    for(const g of stale["proxy-groups"]) g.icon="stale";
    const fixed=vm.runInNewContext(overlay+"\nmain(config)",{config:stale});
    for (const g of result["proxy-groups"]) assert.equal(fixed["proxy-groups"].find(v=>v.name===g.name).icon,g.icon);
    const groups=result["proxy-groups"], keys=groups.map(g=>g.name);
    const valid = n=>keys.includes(n)||["DIRECT","REJECT","REJECT-DROP",...names].includes(n);
    assert.equal(keys[0],"选择代理");
    assert.equal(groups[0].proxies[0],"手动选择");
    assert.equal(new Set(keys).size,keys.length);
    const visible=groups.filter(g=>!g.hidden);
    assert.equal(new Set(visible.map(g=>g.icon)).size,visible.length);
    for (const g of visible) {
        const root = ["消息推送","隐私保护","成人媒体"].includes(g.name) ? "luluape/CustomProxyRuleset@main/Icons/" : "Koolson/Qure@master/IconSet/Color/";
        const host = g.name.endsWith("节点") ? "testingcf" : "cdn";
        assert(g.icon.startsWith("https://"+host+".jsdelivr.net/gh/"+root) && g.icon.endsWith(".png"), g.name);
    }
    for(const g of groups.filter(g=>g.hidden)) {
        assert.equal(g.proxies.length,1);
        assert(visible.some(v=>v.name===g.proxies[0]));
    }
    for (const g of groups) for(const n of g.proxies||[]) assert(valid(n),n);
    for (const r of ["DOMAIN-SUFFIX,deepseek.com,AI",...result.rules]) {
        const [t,p,n]=r.split(",");
        if(t==="RULE-SET") assert(result["rule-providers"][p],p);
        assert(valid(n||p),r);
    }
    assert.deepEqual(Array.from(result.rules.slice(-5)),["RULE-SET,PR_gfw,手动选择","RULE-SET,PR_tld-not-cn,手动选择","RULE-SET,LS_Proxy,手动选择","GEOIP,CN,直接连接","MATCH,选择代理"]);
    const hits=new Set(result.rules.map(r=>r.split(",")[2]));
    for(const name of visible.map(g=>g.name).slice(5,52)) assert(hits.has(name),name);
    return result;
}
const result=render(all);
const panel=result["proxy-groups"];
const visibleCount = list=>list.filter(g=>!g.hidden).length;
assert.equal(visibleCount(panel),61);
assert.equal(panel.filter(g=>g.hidden).length,20);
assert.equal(panel.find(g=>g.name==="AI").proxies[0],"AI 服务");
assert.equal(render(["AI","日本 01"])["proxy-groups"].some(g=>g.name==="AI"),false);
assert.equal(panel.find(g=>g.name==="故障转移").type,"fallback");
assert.equal(panel.find(g=>g.name==="自动选择").type,"url-test");
const small=render(["日本 01","美国 01"]);
assert.equal(visibleCount(small["proxy-groups"]),54);
assert(!small["proxy-groups"].some(g=>g.name==="香港节点"));
assert(render(["CN2GIA | 直布罗陀 02"])["proxy-groups"].some(g=>g.name==="其他节点"));
assert.equal(visibleCount(render(["德国 家宽"])["proxy-groups"]),50);
const suffixes=result.rules.filter(r=>r.startsWith("DOMAIN-SUFFIX,")).map(r=>r.split(",").slice(1));
assert.equal(new Set(suffixes.map(s=>s[0])).size,suffixes.length);
function match(host) {
    return suffixes.find(([d])=>host===d||host.endsWith("."+d))[1];
}
for(const [d,n] of suffixes) assert.equal(match(d),n,d);
for(const [n,domains] of Object.entries({
    "AI 服务":["chatgpt.com","api.anthropic.com","gemini.google.com","copilot.microsoft.com"],
    "AI 模型":["huggingface.co","ollama.com"],
    "开发平台":["github.com","raw.githubusercontent.com","gitlab.com"],
    "容器镜像":["pkg-containers.githubusercontent.com","ghcr.io","registry-1.docker.io"],
    "视频平台":["music.youtube.com","i.ytimg.com","rr1.googlevideo.com"],
    "云计算":["console.aws.amazon.com","cloud.google.com"],
    "学术科研":["scholar.google.com"],"国内网盘":["115.com"],"游戏平台":["store.steampowered.com","xbox.com"],
    "Google 服务":["drive.google.com","mail.google.com"],"Apple 服务":["icloud.com","swscan.apple.com"]
})) for(const d of domains) assert.equal(match(d),n,d);
const selected={"手动选择":"日本 01"};
function exitFor(name,seen=new Set()) {
    assert(!seen.has(name),name);
    seen.add(name);
    const g=panel.find(g=>g.name===name);
    return g && (selected[name]||g.proxies) ? exitFor(selected[name]||g.proxies[0],seen) : name;
}
for(const choice of [undefined,"DIRECT","手动选择","美国节点"]) {
    selected["选择代理"]=choice;
    assert.equal(exitFor("选择代理"),!choice||choice==="手动选择"?"日本 01":choice);
    assert.equal(exitFor("AI 服务"),"日本 01");
    assert.equal(exitFor("远程访问"),"DIRECT");
    assert.equal(exitFor("恶意网站"),"REJECT");
}
selected["AI 服务"]="DIRECT";
assert.equal(exitFor("AI"),"DIRECT");
selected["AI 服务"]="手动选择";
assert.equal(exitFor("AI"),"日本 01");
console.log("PASS",process.argv[2],panel.length,suffixes.length);
