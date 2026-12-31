# Clash Verge Rev 分流扩展

适用于已经通过 ProxyRules 生成的 Mihomo 配置。只给对应订阅添加一次扩展脚本，在原有转换完成之后执行 routing.js。保留原有转换器，避免在同一脚本中定义两个 main。直接输入机场原始订阅会报错。停用此扩展并重载即可还原。

## 选择模式

首次安装或升级时保存脚本并重载一次。使用规则模式，在代理面板顶部的「分流模式」点击「黑名单模式」或「白名单模式」。默认首项为黑名单，客户端可能记住上次选择。以后切换无需修改脚本或重新加载。已有长连接可能继续使用原出口，验证时新建连接。

| 按匹配顺序 | 黑名单模式 | 白名单模式 |
| --- | --- | --- |
| 专项服务、广告、局域网和 LS_Direct | 按原策略或新增专项组 | 同左 |
| PR_gfw、PR_tld-not-cn | 通用代理 | 通用代理 |
| 其余命中 LS_Proxy | DIRECT | 通用代理 |
| 剩余 GEOIP CN | 直接连接 | 直接连接 |
| MATCH | DIRECT | 通用代理 |

参考 [Loyalsoldier](https://github.com/Loyalsoldier/clash-rules)。为支持即时切换，两种模式共用规则顺序和远程列表。白名单也会代理命中 gfw 或 tld-not-cn 的流量，即使其 IP 属于中国。首次使用检查两个 PR_ 规则集是否下载成功。两个单出口辅助组标记为 hidden，客户端可能仍显示它们。只需操作「分流模式」。

## 节点与服务

通用代理默认使用手动选择，与选择代理分开。先在手动选择中指定可用节点，再检查通用代理仍指向手动选择。选择代理可保留 DIRECT。原来跟随选择代理的服务仍会继承 DIRECT，需要代理的 AI、YouTube、Google 等组应分别指定手动选择。直接连接建议保持 DIRECT。

对照 [ACL4SSR](https://github.com/ACL4SSR/ACL4SSR)、[blackmatrix7](https://github.com/blackmatrix7/ios_rule_script/tree/master/rule/Clash) 和 [Sukka](https://github.com/Sukkaw/Surge) 的分类，内置 88 个服务细分组，不额外订阅这些仓库。子组排在父组后面。默认只需设置父组，个别服务可以独立指定节点或 DIRECT。

| 默认跟随 | 服务 |
| --- | --- |
| AI | OpenAI、Claude、Gemini、NotebookLM、Grok、Perplexity、Microsoft Copilot、Cursor、Hugging Face、Ollama |
| OpenAI | OpenAI API |
| Claude | Claude API |
| 通用代理 | GitHub、GitLab、Docker、PyPI、npm、Homebrew、Cloudflare 控制台、Tailscale、Discord、X Twitter、Reddit、Facebook、Instagram、WhatsApp、Messenger、LINE、Signal、Slack、Zoom、Notion、Dropbox |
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

细分按域名后缀而非进程或 URL 路径识别。共享 CDN 可能命中其他组。细分优先于原 AI 和厂商大类，未覆盖的域名继续匹配原规则。通用代理下的服务即使在黑名单模式也默认走手动选择。脚本不修改 DNS、TUN、节点或 IPv6。

## 静态测试

在仓库根目录执行以下命令，使用 Node.js 运行原转换器和扩展，在同一配置模拟默认、白名单、切回黑名单，检查策略引用、兜底和代表性后缀。测试不下载远程规则，也不模拟 Mihomo 内核。

```sh
node scripts/verge/test.cjs Config/Mihomo/mihomo_convert_args.js scripts/verge/routing.js
```
