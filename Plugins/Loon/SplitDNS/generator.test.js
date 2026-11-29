"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const engine = require("./generator.js");

const template = fs.readFileSync(
    path.join(__dirname, "SplitDNS.template"),
    "utf8"
);

const domains = "example.com\nexample.org";

const patterns =
    "example.com, *.example.com, " +
    "example.org, *.example.org";

function generate(mode) {
    return engine.generate(domains, template, mode);
}

function sha256(content) {
    return crypto.createHash("sha256")
        .update(content, "utf8")
        .digest("hex");
}

test("单域名解析", () => {
    assert.deepEqual(
        engine.parseDomains("example.com"),
        ["example.com"]
    );
});

test("多域名及混合分隔符", () => {
    assert.deepEqual(
        engine.parseDomains(
            "example.com，example.org;example.net"
        ),
        ["example.com", "example.org", "example.net"]
    );
});

test("域名规范化及去重", () => {
    assert.deepEqual(
        engine.parseDomains(
            "Example.COM *.example.com example.com."
        ),
        ["example.com"]
    );
});

test("国际化域名", () => {
    assert.equal(
        engine.normalizeDomain("例子.com"),
        "xn--fsqu00a.com"
    );
});

test("非法域名及配置注入拦截", () => {
    for (const value of [
        "",
        "localhost",
        "https://example.com",
        "example.com:443",
        "192.168.1.1",
        "127.1",
        "::1",
        "-example.com",
        "example..com",
        "example.com/path",
        "example.com?x=1",
        "user@example.com",
        "example.com\n[MITM]",
        "example.com\n[Script]",
        "example.com\nFINAL,PROXY"
    ]) {
        assert.throws(
            () => engine.parseDomains(value),
            `Invalid input accepted: ${value}`
        );
    }
});

test("V1 标准模式", () => {
    const result = generate("standard");

    assert.equal(result.mode, "standard");

    assert.ok(result.content.includes(
        `real-ip = ${patterns}`
    ));

    assert.ok(!result.content.includes("skip-proxy"));
    assert.ok(!result.content.includes("bypass-tun"));
});

test("V2 完全绕过模式", () => {
    const result = generate("bypass");

    assert.equal(result.mode, "bypass");

    for (const key of [
        "real-ip",
        "skip-proxy",
        "bypass-tun"
    ]) {
        assert.ok(result.content.includes(
            `${key} = ${patterns}`
        ));
    }
});

test("双模式 System DNS 配置", () => {
    for (const mode of ["standard", "bypass"]) {
        const { content } = generate(mode);

        for (const domain of [
            "example.com",
            "example.org"
        ]) {
            assert.ok(content.includes(
                `${domain} = server:system`
            ));

            assert.ok(content.includes(
                `*.${domain} = server:system`
            ));
        }
    }
});

test("双模式 DIRECT 规则", () => {
    for (const mode of ["standard", "bypass"]) {
        const { content } = generate(mode);

        for (const domain of [
            "example.com",
            "example.org"
        ]) {
            assert.ok(content.includes(
                `DOMAIN-SUFFIX,${domain},DIRECT`
            ));
        }
    }
});

test("旧接口向后兼容", () => {
    assert.deepEqual(
        engine.generate(domains, template),
        generate("standard")
    );
});

test("拒绝未知运行模式", () => {
    assert.throws(() =>
        engine.generate(domains, template, "unknown")
    );
});

test("拒绝不完整模板", () => {
    assert.throws(() =>
        engine.generate(domains, "[General]")
    );
});

test("无残留变量及额外权限", () => {
    for (const mode of ["standard", "bypass"]) {
        const { content } = generate(mode);

        for (const forbidden of [
            "{{",
            "${",
            "[Argument]",
            "[MITM]",
            "[Script]"
        ]) {
            assert.ok(!content.includes(forbidden));
        }
    }
});

test("UTF-8 及文件换行完整性", () => {
    for (const mode of ["standard", "bypass"]) {
        const { content } = generate(mode);

        assert.ok(content.endsWith("\n"));
        assert.ok(!content.endsWith("\n\n"));
        assert.ok(!content.includes("\r"));
        assert.ok(!content.startsWith("\uFEFF"));

        assert.equal(
            Buffer.from(content, "utf8").toString("utf8"),
            content
        );
    }
});

test("V1 已验收文件 SHA256 基准", () => {
    const { content } = generate("standard");

    assert.equal(
        Buffer.byteLength(content, "utf8"),
        430
    );

    assert.equal(
        sha256(content),
        "4892aba0707abdef78ae3327644ba299f0f67c1e264396b0066fec5d3d268fac"
    );
});

test("V2 已验收文件 SHA256 基准", () => {
    const { content } = generate("bypass");

    assert.equal(
        Buffer.byteLength(content, "utf8"),
        566
    );

    assert.equal(
        sha256(content),
        "829cf26ac5f65fb25e17a54988b48e2f2b54f4f1514e7f4df2e0b2653ad41578"
    );
});
