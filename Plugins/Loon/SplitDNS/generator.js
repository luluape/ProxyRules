"use strict";

(function (root) {
    function normalizeDomain(value) {
        let domain = value.trim().toLowerCase();

        domain = domain.replace(/^\*\./, "");
        domain = domain.replace(/\.$/, "");

        if (!domain || /[/:\\?#@%*\[\]\u0000-\u001f]/u.test(domain)) {
            throw new Error(`无效域名：${value}`);
        }

        try {
            domain = new URL(`https://${domain}`).hostname;
        } catch {
            throw new Error(`无效域名：${value}`);
        }

        if (
            domain.length > 253 ||
            !domain.includes(".") ||
            /^\d+\.\d+\.\d+\.\d+$/.test(domain) ||
            !domain.split(".").every(label =>
                /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)
            )
        ) {
            throw new Error(`无效域名：${value}`);
        }

        return domain;
    }

    function parseDomains(input) {
        if (typeof input !== "string") {
            throw new TypeError("域名输入必须为字符串");
        }

        const values = input
            .split(/[\s,，;；]+/u)
            .filter(Boolean);

        if (!values.length) {
            throw new Error("请至少输入一个域名");
        }

        return [...new Set(values.map(normalizeDomain))];
    }

    function generate(input, template, mode = "standard") {
        if (!["standard", "bypass"].includes(mode)) {
            throw new Error(`不支持的运行模式：${mode}`);
        }

        const domains = parseDomains(input);

        const realIP = domains
            .flatMap(domain => [domain, `*.${domain}`])
            .join(", ");

        const hostMap = domains
            .flatMap(domain => [
                `${domain} = server:system`,
                `*.${domain} = server:system`
            ])
            .join("\n");

        const rules = domains
            .map(domain => `DOMAIN-SUFFIX,${domain},DIRECT`)
            .join("\n");

        const general = [`real-ip = ${realIP}`];

        if (mode === "bypass") {
            general.push(
                `skip-proxy = ${realIP}`,
                `bypass-tun = ${realIP}`
            );
        }

        const replacements = {
            GENERAL: general.join("\n"),
            HOST_MAP: hostMap,
            RULES: rules
        };

        if (typeof template !== "string") {
            throw new TypeError("缺少插件模板");
        }

        for (const key of Object.keys(replacements)) {
            if (!template.includes(`{{${key}}}`)) {
                throw new Error(`模板缺少占位符：${key}`);
            }
        }

        const content = template.replace(
            /\{\{([A-Z_]+)\}\}/g,
            (_, key) => {
                if (!(key in replacements)) {
                    throw new Error(`未知占位符：${key}`);
                }
                return replacements[key];
            }
        );

        return {
            domains,
            mode,
            content: content.trimEnd() + "\n"
        };
    }

    const api = Object.freeze({
        normalizeDomain,
        parseDomains,
        generate
    });

    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    } else {
        root.SplitDNS = api;
    }
})(globalThis);
