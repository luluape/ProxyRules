# Clash Verge Rev 分流扩展

适用于已经通过 ProxyRules 生成的 Mihomo 配置。只给对应订阅添加一次扩展脚本，在原有转换完成之后执行 routing.js。保留原有转换器，避免在同一脚本中定义两个 main。直接输入机场原始订阅会报错。停用此扩展并重载即可还原。

## 选择模式

修改 routing.js 顶部的 ROUTING_MODE 并保存、重载，使用规则模式。切换后用新连接验证。

| 值 | 专项规则与原有直连规则之后 | 未命中 |
| --- | --- | --- |
| black（默认） | gfw 和 tld-not-cn 走通用代理 | DIRECT |
| white | LS_Proxy 走通用代理，GEOIP CN 走直接连接 | 通用代理 |

参考 [Loyalsoldier](https://github.com/Loyalsoldier/clash-rules) 的分流方式，保留原配置的专项服务、广告、局域网和 LS_Direct 优先级。黑名单增加两个远程规则集，首次使用检查 PR_gfw 和 PR_tld-not-cn 是否下载成功。白名单沿用原 LS_Proxy。两种模式都保留原有 Telegram IP 规则。

## 节点与服务

通用代理默认使用手动选择，与选择代理分开。先在手动选择中指定可用节点，再检查通用代理仍指向手动选择。选择代理可保留 DIRECT。原来跟随选择代理的服务仍会继承 DIRECT，需要代理的 AI、YouTube、Google 等组应分别指定手动选择。直接连接建议保持 DIRECT。

参考 [ACL4SSR](https://github.com/ACL4SSR/ACL4SSR/blob/master/Clash/config/ACL4SSR_Online_Full.ini) 的服务细分。新增组可单独选择地区、手动选择或 DIRECT。

| 默认跟随 | 新组 |
| --- | --- |
| AI | OpenAI、Claude、Gemini |
| 通用代理 | GitHub、Docker、Discord、X Twitter、Reddit |
| Microsoft | OneDrive、Bing |
| Apple | iCloud |
| YouTube | YouTube Music |
| Global Media | Disney+ |
| Game | Xbox |

细分使用域名后缀，覆盖常用服务入口。共享 CDN 仍可能命中其他组，例如 YouTube Music 的 googlevideo.com 流量可能走 YouTube。检查连接中的 Rule 和 Chains。脚本不改 DNS、TUN、节点或 IPv6。

## 静态测试

在仓库根目录执行以下命令，使用 Node.js 运行原转换器和扩展，检查两种模式的引用、兜底和代表性后缀。测试不下载远程规则，也不模拟 Mihomo 内核。

```sh
node scripts/verge/test.cjs Config/Mihomo/mihomo_convert_args.js scripts/verge/routing.js
```
