const fs=require("fs"), vm=require("vm"), assert=require("assert");
const src=fs.readFileSync(process.argv[2],"utf8");
const overlay=fs.readFileSync(process.argv[3],"utf8");
{
 const ctx={$arguments:{dns:true},config:{proxies:[{name:"日本 01"},{name:"美国 01"}]}};
 const config=vm.runInNewContext(src+"\nmain(config)",ctx);
 const before=JSON.stringify(config.dns);
 const result=vm.runInNewContext(overlay+'\nmain(config)',{config});
 const groups=result["proxy-groups"], names=groups.map(g=>g.name);
 console.log("Panel",names.length,result.rules.slice(-4));
 assert.equal(JSON.stringify(result.dns),before);
 assert.equal(new Set(names).size,names.length);
 const valid=n=>names.includes(n)||["DIRECT","REJECT","REJECT-DROP","日本 01","美国 01"].includes(n);
 for(const g of groups) for(const n of g.proxies||[])assert(valid(n),n);
 for(const r of result.rules){const [t,p,n]=r.split(",");if(t==="RULE-SET")assert(result["rule-providers"][p],p);assert(valid(n||p),r)}
 assert.equal(result.rules.filter(r=>r.startsWith("MATCH,")).length,1);
 assert.equal(result.rules.at(-1),"MATCH,选择代理");
 assert.equal(groups.find(g=>g.name==="GitHub").proxies[0],"手动选择");
 for(const [host,group] of [["music.youtube.com","YouTube Music"],["accounts.youtube.com","YouTube"],["a.googlevideo.com","YouTube 视频流"],["api.openai.com","OpenAI API"],["tv.applemusic.com","Apple TV"],["outlook.office365.com","Outlook"],["ghcr.io","GHCR"],["raw.githubusercontent.com","GitHub Raw"],["auth.docker.io","Docker 镜像"],["chatgpt.com","OpenAI"],["github.com","GitHub"]]){
 const rule=result.rules.find(r=>{const [t,d]=r.split(",");return t==="DOMAIN-SUFFIX"&&(host===d||host.endsWith("."+d))});
 assert.equal(rule.split(",")[2],group);
 }

 const suffixes=result.rules.filter(r=>r.startsWith("DOMAIN-SUFFIX,")).map(r=>r.split(",")[1]);
 assert.equal(new Set(suffixes).size,suffixes.length);
 suffixes.forEach((d,i)=>assert(!suffixes.slice(0,i).some(p=>d.endsWith("."+p)),d));
 assert.equal(names[0],"选择代理");
 assert.equal(groups[0].proxies[0],"手动选择");
 for(const old of ["分流模式","黑名单模式","白名单模式","通用代理"]) assert(!names.includes(old));
 const selected = {"选择代理":"DIRECT", "YouTube":"手动选择", "AI":"手动选择", "手动选择":"日本 01"};
 function resolve(name, seen=new Set()){
   assert(!seen.has(name), "Cycle at "+name);
   seen.add(name);
   const group=groups.find(g=>g.name===name);
   if(!group || (!selected[name] && !group.proxies?.length)) return name;
   return resolve(selected[name] || group.proxies[0],seen);
 }
 function route(...hits){
   const r=result.rules.find(r=>r.startsWith("MATCH,") || hits.includes(r.split(",")[1]));
   return resolve(r.split(",").at(-1));
 }
 for(const g of groups.filter(g=>g.type==="select" && g.proxies?.length)) resolve(g.name);
 assert.equal(route("googlevideo.com"),"日本 01");
 selected["YouTube 视频流"]="DIRECT";
 assert.equal(route("googlevideo.com"),"DIRECT");
 assert.equal(route("youtube.com"),"日本 01");
 for(const choice of [undefined,"DIRECT","手动选择","DIRECT"]){
   selected["选择代理"]=choice;
   assert.equal(route(),choice==="DIRECT"?"DIRECT":"日本 01");
   assert.equal(route("LS_Proxy","CN"),"日本 01");
   assert.equal(route("CN"),"DIRECT");
   assert.equal(route("LS_Direct","PR_gfw"),"DIRECT");
   for(const hit of ["PR_gfw","PR_tld-not-cn","youtube.com","chatgpt.com","github.com"])
     assert.equal(route(hit,"CN"),"日本 01");
   console.log(choice || "default", "PASS");
 }
 selected["AI"]="选择代理";
 assert.equal(route("chatgpt.com"),"DIRECT");
}
