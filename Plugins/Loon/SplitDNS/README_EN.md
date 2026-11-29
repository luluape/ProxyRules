# Split DNS 2.0 for Loon

[简体中文](README.md)

A browser-based Split DNS plugin generator for Loon. It helps users access self-hosted services across home and external networks using system DNS resolution and direct routing.

## Features

- Supports multiple custom domains and subdomains.
- Supports internationalized domain names (IDN).
- Domain normalization, deduplication and validation.
- V1 Standard Mode and V2 Full Bypass Mode.
- Real-time configuration generation and preview.
- Copy configuration or export .lpx plugin files.
- Supports iPhone Safari downloads and Loon imports.
- Responsive layout with dark mode support.
- No backend or third-party runtime dependencies.
- User-entered domains are processed locally in the browser.

## Use Cases

Suitable for domain-based self-hosted services, including Jellyfin, Emby, Immich, Nextcloud, NAS and Home Assistant.

For example, the same domain may resolve to a private IP address on your home network and a public IP address on external networks.

## How It Works

This tool does not provide a DNS server or modify DNS records.

| Network | DNS Result | Expected Connection |
| --- | --- | --- |
| Home Wi-Fi | Private IP | Local direct connection |
| Cellular | Public IP | Public direct connection |
| External Wi-Fi | Public IP | Public direct connection |

Correct internal and external DNS configuration is required. The destination service must also be reachable.

## Operating Modes

| Feature | V1 Standard | V2 Full Bypass |
| --- | --- | --- |
| real-ip | Enabled | Enabled |
| System DNS | Enabled | Enabled |
| DIRECT | Enabled | Enabled |
| skip-proxy | Disabled | Enabled |
| bypass-tun | Disabled | Enabled |

### V1 Standard Mode

Uses system DNS and DIRECT routing for specified domains while retaining Loon's traffic interception mechanisms.

### V2 Full Bypass Mode

Adds skip-proxy and bypass-tun to the standard mode, with the intention of reducing Loon's interception of traffic for specified domains.

V2 is selected by default in the web interface.

It is intended for trusted self-hosted services and scenarios involving network switching, DNS caching or connection reuse.

Actual bypass behavior depends on the Loon version and operating system. Bypassed traffic may no longer receive the corresponding proxy rules, traffic logging, rewrites or other processing.

## Usage

1. Open the Split DNS web generator.
2. Enter your domains.
3. Select an operating mode.
4. Review the generated configuration.
5. Export the .lpx plugin file.
6. Import the local plugin into Loon.
7. Enable the plugin and test connectivity.

Example input:

    example.com
    example.org

Domains can be separated by spaces, newlines, commas or semicolons.

Do not include protocols, ports, paths or query parameters.

## Configuration Examples

### V1 Standard Mode

    [General]
    real-ip = example.com, *.example.com

    [Host]
    example.com = server:system
    *.example.com = server:system

    [Rule]
    DOMAIN-SUFFIX,example.com,DIRECT

### V2 Full Bypass Mode

    [General]
    real-ip = example.com, *.example.com
    skip-proxy = example.com, *.example.com
    bypass-tun = example.com, *.example.com

    [Host]
    example.com = server:system
    *.example.com = server:system

    [Rule]
    DOMAIN-SUFFIX,example.com,DIRECT

Actual exported plugins also include complete plugin metadata.

## iPhone Safari

Generate, download and import plugins directly using iPhone Safari without a computer or AirDrop.

Exported filenames:

- SplitDNS-V1.lpx
- SplitDNS-V2.lpx

The download function uses the application/octet-stream MIME type to improve Safari compatibility with .lpx files.

For the same domains, enable only one generated mode at a time to avoid duplicate configurations.

## DNS Caching and Network Switching

Loon, operating systems, DNS servers and applications may cache DNS results or reuse existing connections.

Previous DNS results or connections may temporarily persist after switching networks.

If connectivity or transfer performance becomes abnormal:

1. Verify DNS resolution on the current network.
2. Restart the affected application.
3. Disable and re-enable Loon.
4. Try V2 Full Bypass Mode.

V2 does not guarantee that all DNS caches are cleared or that network switching is seamless in every environment.

## Privacy and Security

- Domain validation and plugin generation run locally in the browser.
- User-entered domains are not submitted to remote services.
- User input is not saved using cookies or persistent browser storage.
- No third-party analytics or tracking scripts.
- No registration or login required.
- No MITM, script execution or certificate configuration is generated.

Loading the website requires requests to its static hosting provider, which may retain ordinary access logs.

Exported plugins contain the domains entered by the user. Do not upload private plugins to public repositories or share them publicly.

## Online Generator

GitHub Pages hosting is planned.

The public URL will be published after deployment.

## Local Development

From the repository root:

    cd Plugins/Loon/SplitDNS
    python3 -m http.server 18765 --bind 127.0.0.1

Open the following address in your browser:

http://127.0.0.1:18765/

Use an HTTP server because the application needs to load its configuration template.

## Automated Tests

Node.js 20 or later is recommended.

From the repository root:

    node --test Plugins/Loon/SplitDNS/generator.test.js

The current test suite contains 16 tests covering domain validation, configuration injection prevention, both operating modes, backward compatibility, template validation, UTF-8 encoding and SHA256 regression baselines.

## Project Structure

    SplitDNS/
    ├── README.md
    ├── README_EN.md
    ├── index.html
    ├── style.css
    ├── app.js
    ├── generator.js
    ├── generator.test.js
    └── SplitDNS.template

## Limitations

This tool generates Loon configurations only. It does not provide a proxy service or automatically configure DNS servers or reverse proxies.

Use bypass mode only for trusted domains that are intended to connect directly.

Actual connectivity depends on DNS configuration, Loon version, network conditions and destination service availability.

## Author

luluape

Part of the ProxyRules project.

https://github.com/luluape/ProxyRules
