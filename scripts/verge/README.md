# Clash Verge Rev 分流扩展

标准 Config/Mihomo 下的 YAML 和转换脚本已内置此功能。使用原订阅地址更新并重新加载，无需另装 routing.js。旧配置可以单独使用该脚本作为后置扩展。已有旧版扩展时请停用旧副本，避免重复处理。

## 选择出口

在「手动选择」指定节点。将「选择代理」设为 DIRECT 时，未匹配流量直连。选手动选择或地区节点时，未匹配流量走对应出口。首次默认手动选择，客户端可能恢复之前保存的选择。更改后使用新连接验证。

| 匹配顺序 | 出口 |
| --- | --- |
| 专项服务、广告、局域网和 LS_Direct | 原策略或细分组 |
| PR_gfw、PR_tld-not-cn、LS_Proxy | 手动选择 |
| 剩余 GEOIP CN | 直接连接 |
| MATCH | 选择代理 |

参考 [Loyalsoldier](https://github.com/Loyalsoldier/clash-rules)。两种用法共用规则列表。原来跟随「选择代理」的服务仍会随它切换，需要始终代理的 AI、YouTube、Google 等组可指定「手动选择」。直接连接建议保持 DIRECT。

对照 [ACL4SSR](https://github.com/ACL4SSR/ACL4SSR)、[blackmatrix7](https://github.com/blackmatrix7/ios_rule_script/tree/master/rule/Clash) 和 [Sukka](https://github.com/Sukkaw/Surge) 的分类，内置 88 个服务细分组，不额外订阅这些仓库。子组排在父组后面。默认只需设置父组，个别服务可以独立指定节点或 DIRECT。

| 默认跟随 | 服务 |
| --- | --- |
| AI | OpenAI、Claude、Gemini、NotebookLM、Grok、Perplexity、Microsoft Copilot、Cursor、Hugging Face、Ollama |
| OpenAI | OpenAI API |
| Claude | Claude API |
| 手动选择 | GitHub、GitLab、Docker、PyPI、npm、Homebrew、Cloudflare 控制台、Tailscale、Discord、X Twitter、Reddit、Facebook、Instagram、WhatsApp、Messenger、LINE、Signal、Slack、Zoom、Notion、Dropbox |
| GitHub | GitHub Copilot、GitHub 下载、GitHub Raw、GHCR |
| Docker | Docker 镜像 |
| Google | Google 搜索、Google Drive、Gmail、Google Play、Google Maps、Google Photos、Google 翻译、Google 登录、Google Cloud |
| Microsoft | OneDrive、Bing、Microsoft 365、Outlook、Teams、Azure、Windows 更新 |
| Apple | iCloud、Apple 账户、Apple 更新、App Store、Apple Music、Apple TV、Apple 开发者 |
| YouTube | YouTube Music、YouTube 视频流、YouTube 图片 |
| Global Media | Disney+、Prime Video、HBO Max、Hulu、Twitch、BBC iPlayer、SoundCloud、TIDAL |
| Game | Xbox、PlayStation、Nintendo、Epic、Battle.net、EA、Ubisoft |
| Steam | Steam 商店、Steam 社区、Steam 下载 |
| 直接连接 | Steam 国内下载、哔哩哔哩、115 网盘、阿里云盘、百度网盘、网易云音乐 |

## 匹配边界

同一服务的网页、API、下载可使用不同出口。登录或播放异常时，建议先让子组跟随父组。YouTube 和 YouTube Music 共用的视频域名 googlevideo.com 由「YouTube 视频流」控制。GHCR 默认跟随 GitHub，Docker 镜像跟随 Docker。Homebrew 仅覆盖 brew.sh，下载瓶还可能经过 GHCR 或 GitHub 下载。

细分按域名后缀而非进程或 URL 路径识别。共享 CDN 可能命中其他组。细分优先于原 AI 和厂商大类，未覆盖的域名继续匹配原规则。脚本不修改 DNS、TUN、节点或 IPv6。

## 静态测试

在仓库根目录执行以下命令，使用 Node.js 运行原转换器和扩展，在同一配置模拟默认、黑名单、切回白名单，检查策略引用、兜底和代表性后缀。测试不下载远程规则，也不模拟 Mihomo 内核。

```sh
node scripts/verge/test.cjs Config/Mihomo/mihomo_convert_args.js scripts/verge/routing.js
```
