# Mihomo 分流面板

标准 [Mihomo 配置与转换脚本](../../Config/Mihomo) 已内置此功能。沿用原订阅地址更新，停用另行加载的旧版 routing.js。使用 Sub-Store 时先更新转换结果。手动选择一个可用节点，再检查改名后的业务组。旧版各子组的不同选择无法自动合并。

## 只刷新图标

更新上游订阅后仍看到旧图标时，可将 [icons.js](icons.js) 作为 Clash Verge Rev 对应订阅的最后一个扩展脚本。已有扩展时单独添加，避免覆盖原逻辑。它只写入已知策略组的 icon 字段，未知组保持原样。标准转换器已内置图标，正常更新时无需额外添加。

## 旧规则兼容

旧覆写中的 `DOMAIN-SUFFIX,deepseek.com,AI` 可继续使用，AI 会跟随「AI 服务」。20 个旧版基础服务名称通过隐藏的单出口组兼容，支持隐藏的面板仍显示最多 61 个组。若客户端展示隐藏组，只需调整对应的新组。新规则建议直接使用新名称。订阅中已有同名节点时，保留节点名称，旧规则应手动改指新组。

## 日常切换

- 「选择代理」默认使用「手动选择」。改为 DIRECT 后，未匹配流量直连。选择地区则让未匹配流量使用该地区。
- PR_gfw、PR_tld-not-cn 和 LS_Proxy 始终使用「手动选择」。前置专项规则优先。LS_Direct 和 GEOIP CN 走「直接连接」。
- 每个业务组独立选择。只有指定跟随「选择代理」的组才会随兜底切换。需要直连的本地服务请保留「直接连接」为 DIRECT。
- 自动选择按延迟选节点，故障转移按可用性切换。地区覆盖香港、台湾、新加坡、日本、美国、韩国、英国、德国及其他。测速间隔 300 秒，按需触发。其他地区手动选择。
- 5 个基础组、47 个业务及过滤组、9 个地区组，完整面板共 61 组。转换脚本按可见节点及 threshold 过滤地区。只有家宽等排除节点时保留手动选择。静态 YAML 或动态代理提供方缺少完整节点清单，会保留地区入口。彩色图标沿用 [Koolson/Qure](https://github.com/Koolson/Qure/tree/master/IconSet/Color)，消息推送、隐私保护和成人媒体沿用 [CustomProxyRuleset](https://github.com/luluape/CustomProxyRuleset/blob/main/Icons/Firebase.png) 所在图标库的 Firebase、Sougou 和 Ehentai 图标。

## 业务组和默认出口

| 业务组 | 默认出口 | 代表域名或规则集 |
| --- | --- | --- |
| AI 服务 | 手动选择 | chatgpt.com、openai.com、oaistatic.com、AI |
| AI 模型 | 手动选择 | huggingface.co、hf.co、huggingface.com |
| 开发平台 | 手动选择 | github.com、github.io、githubusercontent.com |
| 容器镜像 | 手动选择 | docker.io、docker.com、dockerhub.com |
| 软件仓库 | 手动选择 | brew.sh、npmjs.org、npmjs.com |
| 云计算 | 手动选择 | aws.amazon.com、console.aws.amazon.com、portal.azure.com |
| 网络基础设施 | 手动选择 | dash.cloudflare.com、api.cloudflare.com、developers.cloudflare.com |
| Google 服务 | 手动选择 | google.com、gmail.com、googlemail.com、Google |
| Apple 服务 | 直接连接 | apple.com、icloud.com、icloud.com.cn、Apple |
| Microsoft 服务 | 直接连接 | microsoft.com、bing.com、bing.net、Microsoft |
| 办公协作 | 手动选择 | slack.com、slack-edge.com、slack-msgs.com |
| 学术科研 | 手动选择 | arxiv.org、nature.com、science.org、GlobalScholar |
| 即时通信 | 手动选择 | telegram.org、t.me、whatsapp.com、Telegram、LS_TelegramIP |
| 社交媒体 | 手动选择 | x.com、twitter.com、twimg.com |
| 社区论坛 | 手动选择 | reddit.com、redd.it、redditmedia.com |
| 邮件服务 | 手动选择 | proton.me、protonmail.com、protonmail.ch |
| 消息推送 | 直接连接 | push.apple.com、push-apple.com、mtalk.google.com、GoogleFCM |
| 视频平台 | 手动选择 | youtube.com、youtu.be、youtube-nocookie.com、YouTubeMusic、YouTube |
| 国际流媒体 | 手动选择 | netflix.com、nflxvideo.net、disneyplus.com、Netflix、Stream_US、Stream_Global |
| 港台媒体 | 手动选择 | gamer.com.tw、mytvsuper.com、viu.tv、Stream_TW |
| 日本媒体 | 手动选择 | abema.tv、tver.jp、dmm.com、Stream_JP |
| 国内媒体 | 直接连接 | bilibili.com、bilivideo.com、hdslb.com、BiliBili |
| 音乐服务 | 手动选择 | spotify.com、scdn.co、tidal.com、Spotify |
| 直播平台 | 手动选择 | twitch.tv、twitchcdn.net、ttvnw.net |
| 短视频 | 手动选择 | tiktok.com、tiktokcdn.com、likee.video、TikTok |
| 游戏平台 | 手动选择 | steampowered.com、steamcommunity.com、steamcontent.com、Steam、Game、Playhorny、Nikke |
| 成人媒体 | 手动选择 | e-hentai.org、exhentai.org、E-Hentai、PornSite、Furrybar |
| 国际网盘 | 手动选择 | dropbox.com、dropboxapi.com、dropboxusercontent.com |
| 国内网盘 | 直接连接 | 115.com、115cdn.com、115cdn.net |
| 下载服务 | 手动选择 | sourceforge.net、fosshub.com、download.mozilla.org |
| BT/PT 下载 | 直接连接 | opentrackr.org、tracker.openbittorrent.com、tracker.torrent.eu.org |
| 远程访问 | 直接连接 | tailscale.com、tailscale.io、zerotier.com |
| 网络测速 | 直接连接 | speedtest.net、speedtestcustom.com、speed.cloudflare.com、Speedtest |
| DNS 服务 | 直接连接 | dns.google、cloudflare-dns.com、dns.quad9.net |
| 身份认证 | 手动选择 | auth0.com、okta.com、okta-emea.com |
| 系统服务 | 直接连接 | deb.debian.org、security.debian.org、archive.ubuntu.com |
| 新闻资讯 | 手动选择 | bbc.com、bbc.co.uk、reuters.com |
| 海外购物 | 手动选择 | amazon.com、amazon.co.jp、ebay.com |
| 金融支付 | 手动选择 | paypal.com、paypalobjects.com、stripe.com |
| 数字资产 | 手动选择 | binance.com、okx.com、coinbase.com |
| 在线教育 | 手动选择 | coursera.org、udemy.com、edx.org |
| 地图出行 | 手动选择 | openstreetmap.org、uber.com、booking.com |
| 广告拦截 | REJECT | ADBlock |
| 隐私保护 | REJECT | data.mistat.xiaomi.com、telemetry.microsoft.com、vortex.data.microsoft.com、SogouPrivacy |
| 恶意网站 | REJECT | Threat |
| 追踪统计 | REJECT | google-analytics.com、analytics.google.com、app-measurement.com |
| 局域网络 | 直接连接 | local、lan、home.arpa、LocalNetwork、LocalNetworkIP、LS_LanCIDR |

## 规则覆盖

沿用原 30 个规则提供方和 [Loyalsoldier](https://github.com/Loyalsoldier/clash-rules) 两个列表，新增 [blackmatrix7](https://github.com/blackmatrix7/ios_rule_script/tree/master/rule/Clash) 的 BiliBili、Speedtest、GlobalScholar 和 [HaGeZi TIF mini](https://github.com/hagezi/dns-blocklists) 域名列表。详细匹配顺序见 [routing.js](routing.js)。图标与远程规则需要网络访问。

- 先处理本地网络、威胁域名、隐私和广告。BT/PT 进程规则需要内核能识别本机进程，无法识别其他主机的进程。Tracker 域名只覆盖部分连接。
- 业务域名优先于综合规则。比如 Google Drive 归 Google 服务，Gemini 归 AI 服务，Google Cloud 归云计算。GitHub 下载归开发平台，GHCR 归容器镜像。共享域名无法按 URL 路径区分业务。
- DNS 服务组只匹配可识别的客户端 DNS 服务域名，不改内核上游 DNS。规则匹配不能保证覆盖所有第三方资源。可在连接面板查看新连接的 Rule 和 Chains。

## 验证

在仓库根目录运行以下命令。静态检查覆盖组名、规则绑定、引用、地区筛选和代表域名。实机仍需检查各规则集下载和节点连通性。

```sh
python3 scripts/validate_cross_client.py
for file in Config/Mihomo/*.js; do
  node scripts/verge/test.cjs "$file" scripts/verge/routing.js || exit 1
done
```
