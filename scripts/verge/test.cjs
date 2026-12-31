const fs=require("fs"), vm=require("vm"), assert=require("assert");
const src=fs.readFileSync(process.argv[2],"utf8");
const overlay=fs.readFileSync(process.argv[3],"utf8");
for(const mode of ["black","white"]) {
 const ctx={$arguments:{dns:true},config:{proxies:[{name:"日本 01"},{name:"美国 01"}]}};
 const config=vm.runInNewContext(src+"\nmain(config)",ctx);
 const before=JSON.stringify(config.dns);
 const result=vm.runInNewContext(overlay.replace('ROUTING_MODE = "black"', 'ROUTING_MODE = "' + mode + '"')+'\nmain(config)',{config});
 const groups=result["proxy-groups"], names=groups.map(g=>g.name);
 console.log(mode,names.length,result.rules.slice(-4));
 assert.equal(JSON.stringify(result.dns),before);
 assert.equal(new Set(names).size,names.length);
 const valid=n=>names.includes(n)||["DIRECT","REJECT","REJECT-DROP","日本 01","美国 01"].includes(n);
 for(const g of groups) for(const n of g.proxies||[])assert(valid(n),n);
 for(const r of result.rules){const [t,p,n]=r.split(",");if(t==="RULE-SET")assert(result["rule-providers"][p],p);assert(valid(n||p),r)}
 assert.equal(result.rules.filter(r=>r.startsWith("MATCH,")).length,1);
 assert.equal(result.rules.at(-1),mode==="black"?"MATCH,DIRECT":"MATCH,通用代理");
 assert.equal(groups.find(g=>g.name==="通用代理").proxies[0],"手动选择");
 for(const [host,group] of [["music.youtube.com","YouTube Music"],["accounts.youtube.com","YouTube"],["a.googlevideo.com","YouTube"],["chatgpt.com","OpenAI"],["github.com","GitHub"]]){
 const rule=result.rules.find(r=>{const [t,d]=r.split(",");return t==="DOMAIN-SUFFIX"&&(host===d||host.endsWith("."+d))});
 assert.equal(rule.split(",")[2],group);
 }
}