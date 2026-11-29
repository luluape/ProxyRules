# Split DNS 2.0 for Loon

[English](README_EN.md)

面向 Loon 用户的自定义域名 Split DNS 插件生成器，实现自建服务在家庭局域网与外部网络之间的访问切换。

## 功能特性

- 支持多个自定义域名及其子域名。
- 支持国际化域名（IDN）。
- 支持域名规范化、去重及合法性校验。
- 支持 V1 标准模式和 V2 完全绕过模式。
- 实时生成、预览及复制插件配置。
- 支持导出 .lpx 插件文件。
- 支持 iPhone Safari 下载及导入 Loon。
- 支持移动端布局和深色模式。
- 无后端服务，无第三方运行依赖。
- 用户输入的域名仅在浏览器本地处理。

## 适用场景

适用于 Jellyfin、Emby、Immich、Nextcloud、NAS、Home Assistant 等通过自定义域名访问的自建服务。

同一域名在家庭网络中解析为内网 IP，在外部网络中解析为公网 IP，从而实现不同网络环境下的直连访问。

## 工作原理

本工具不提供 DNS 服务器，也不修改 DNS 记录。

| 网络环境 | DNS 解析结果 | 预期访问路径 |
| --- | --- | --- |
| 家庭 Wi-Fi | 内网 IP | 局域网直连 |
| 蜂窝网络 | 公网 IP | 公网直连 |
| 外部 Wi-Fi | 公网 IP | 公网直连 |

使用前需要正确配置内外网 DNS，并确保目标服务可达。

## 运行模式

| 功能 | V1 标准模式 | V2 完全绕过模式 |
| --- | --- | --- |
| real-ip | 启用 | 启用 |
| System DNS | 启用 | 启用 |
| DIRECT | 启用 | 启用 |
| skip-proxy | 不启用 | 启用 |
| bypass-tun | 不启用 | 启用 |

### V1 标准模式

指定域名使用系统 DNS 和 DIRECT 策略，同时保留 Loon 流量接管机制。

### V2 完全绕过模式

在 V1 基础上增加 skip-proxy 和 bypass-tun，旨在减少 Loon 对指定域名流量的接管。

网页默认选择 V2。

适用于可信的自建服务，以及存在网络切换、DNS 缓存或连接复用问题的场景。

实际绕过行为取决于 Loon 版本及系统网络环境。绕过的流量可能不再经过相应的代理规则、流量记录、重写或其他处理机制。

## 使用方法

1. 打开 Split DNS 网页生成器。
2. 输入需要配置的域名。
3. 选择运行模式。
4. 检查生成的配置。
5. 导出 .lpx 插件文件。
6. 在 Loon 中导入本地插件。
7. 启用插件并测试访问。

输入示例：

    example.com
    example.org

支持换行、空格、中英文逗号及分号分隔。

请勿输入协议、端口、路径或查询参数。

## 配置示例

### V1 标准模式

    [General]
    real-ip = example.com, *.example.com

    [Host]
    example.com = server:system
    *.example.com = server:system

    [Rule]
    DOMAIN-SUFFIX,example.com,DIRECT

### V2 完全绕过模式

    [General]
    real-ip = example.com, *.example.com
    skip-proxy = example.com, *.example.com
    bypass-tun = example.com, *.example.com

    [Host]
    example.com = server:system
    *.example.com = server:system

    [Rule]
    DOMAIN-SUFFIX,example.com,DIRECT

实际导出的插件包含完整元数据。

## iPhone Safari

支持直接通过 iPhone Safari 生成、下载及导入插件，无需电脑或 AirDrop 中转。

导出文件名称：

- SplitDNS-V1.lpx
- SplitDNS-V2.lpx

下载功能使用 application/octet-stream MIME 类型，以改善 Safari 对 .lpx 文件扩展名的兼容性。

建议同一组域名只启用一种模式生成的插件，避免重复配置。

## DNS 缓存与网络切换

Loon、操作系统、DNS 服务器及应用程序均可能存在 DNS 缓存或连接复用机制。

网络切换后，旧的解析结果或连接可能暂时保留。

出现访问或传输异常时，可以尝试：

1. 确认当前网络的 DNS 解析结果。
2. 关闭并重新打开相关应用。
3. 关闭并重新开启 Loon。
4. 尝试 V2 完全绕过模式。

V2 不保证清除所有 DNS 缓存，也不保证所有网络环境均可实现无感切换。

## 隐私与安全

- 域名校验及插件生成均在浏览器本地完成。
- 不向远程服务提交用户输入的域名。
- 不使用 Cookie 或浏览器持久化存储保存用户输入。
- 不包含第三方分析、统计或跟踪脚本。
- 不需要注册或登录。
- 不生成 MITM、脚本执行或证书相关配置。

网页加载仍需向静态托管服务请求必要资源，托管服务可能记录常规访问日志。

导出的插件包含用户输入的域名，请勿将私人插件上传至公开仓库或公开分享。

## 在线使用

计划通过 GitHub Pages 提供在线生成器。

正式部署后公布访问地址。

## 本地运行

在仓库根目录执行：

    cd Plugins/Loon/SplitDNS
    python3 -m http.server 18765 --bind 127.0.0.1

浏览器访问：

http://127.0.0.1:18765/

由于生成器需要加载配置模板，请通过 HTTP 服务访问。

## 自动化测试

建议使用 Node.js 20 或更高版本。

在仓库根目录执行：

    node --test Plugins/Loon/SplitDNS/generator.test.js

当前包含 16 组自动化测试，覆盖域名校验、配置注入拦截、双模式生成、向后兼容、模板完整性、UTF-8 编码及 SHA256 回归基准。

## 项目结构

    SplitDNS/
    ├── README.md
    ├── README_EN.md
    ├── index.html
    ├── style.css
    ├── app.js
    ├── generator.js
    ├── generator.test.js
    └── SplitDNS.template

## 注意事项

本工具仅生成 Loon 配置，不提供代理服务，也不会自动配置 DNS 服务器或反向代理。

仅建议对可信且确实需要直连的域名使用绕过模式。

## 作者

luluape

本工具是 ProxyRules 项目的一部分。

https://github.com/luluape/ProxyRules
