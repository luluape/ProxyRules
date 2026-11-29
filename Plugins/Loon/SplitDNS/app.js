"use strict";

(() => {
    const $ = id => document.getElementById(id);

    const input = $("domains");
    const preview = $("preview");
    const status = $("status");
    const count = $("count");
    const generateButton = $("generate");
    const clearButton = $("clear");
    const downloadButton = $("download");
    const copyButton = $("copy");

    const modeInputs =
        document.querySelectorAll('input[name="mode"]');

    const proxyMode = $("proxy-mode");
    const tunMode = $("tun-mode");

    let template = null;
    let generated = "";
    let generatedMode = null;

    function getMode() {
        return document.querySelector(
            'input[name="mode"]:checked'
        ).value;
    }

    function updateModeDisplay() {
        const bypass = getMode() === "bypass";
        proxyMode.textContent = bypass ? "绕过" : "保留";
        tunMode.textContent = bypass ? "绕过" : "保留";
    }

    function setStatus(message, error = false) {
        status.textContent = message;
        status.classList.toggle("error", error);
    }

    function resetOutput(message = "请输入域名") {
        generated = "";
        generatedMode = null;
        preview.textContent = message;
        count.textContent = "0 个域名";
        downloadButton.disabled = true;
        copyButton.disabled = true;
    }

    function generate() {
        updateModeDisplay();

        if (!template) {
            return;
        }

        if (!input.value.trim()) {
            resetOutput();
            setStatus("请输入需要使用系统 DNS 的域名");
            return;
        }

        try {
            const result = SplitDNS.generate(
                input.value,
                template,
                getMode()
            );

            generated = result.content;
            generatedMode = result.mode;
            preview.textContent = generated;
            count.textContent =
                `${result.domains.length} 个域名`;

            downloadButton.disabled = false;
            copyButton.disabled = false;

            setStatus("生成成功，配置仅保存在当前页面");
        } catch (error) {
            resetOutput("无法生成配置，请检查输入");
            setStatus(error.message, true);
        }
    }

    function download() {
        if (!generated) {
            return;
        }

        const blob = new Blob(
            [generated],
            { type: "application/octet-stream" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        const filename = generatedMode === "bypass"
            ? "SplitDNS-V2.lpx"
            : "SplitDNS-V1.lpx";

        link.download = filename;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 30000);

        setStatus(`已请求导出 ${filename}，请检查下载结果`);
    }

    async function copy() {
        if (!generated) {
            return;
        }

        try {
            await navigator.clipboard.writeText(generated);
            setStatus("插件配置已复制");
        } catch {
            const selection = window.getSelection();
            const range = document.createRange();

            range.selectNodeContents(preview);
            selection.removeAllRanges();
            selection.addRange(range);

            setStatus("已选中配置，请手动复制");
        }
    }

    function clear() {
        input.value = "";
        resetOutput();
        setStatus("已清空当前页面的输入和预览");
        input.focus();
    }

    async function initialize() {
        try {
            const response = await fetch(
                "./SplitDNS.template",
                {
                    cache: "no-store",
                    credentials: "omit",
                    referrerPolicy: "no-referrer"
                }
            );

            if (!response.ok) {
                throw new Error(
                    `模板加载失败：HTTP ${response.status}`
                );
            }

            template = await response.text();

            // 使用公开示例验证模板完整性
            SplitDNS.generate(
                "example.com", template, "standard"
            );

            SplitDNS.generate(
                "example.com", template, "bypass"
            );

            generateButton.disabled = false;
            generate();
        } catch {
            resetOutput("模板加载失败");
            setStatus(
                "无法加载模板，请通过 HTTP 或 HTTPS 访问页面",
                true
            );
        }
    }

    modeInputs.forEach(element => {
        element.addEventListener("change", generate);
    });

    input.addEventListener("input", generate);
    generateButton.addEventListener("click", generate);
    clearButton.addEventListener("click", clear);
    downloadButton.addEventListener("click", download);
    copyButton.addEventListener("click", copy);

    initialize();
})();
