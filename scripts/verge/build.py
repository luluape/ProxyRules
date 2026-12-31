"""Build standard Mihomo artifacts from the same routing.js as Verge."""
import json
from pathlib import Path
import subprocess
import sys
import yaml

HERE = Path(__file__).resolve().parent
KEYS = ("proxy-groups", "rule-providers", "rules")


def build(folder):
    script = (HERE / "routing.js").read_text(encoding="utf-8")
    converters = sorted(folder.glob("mihomo_convert_*.js"))
    profiles = sorted(folder.glob("mihomo_config_*.yaml"))
    if not profiles or not converters:
        raise ValueError(f"Missing standard Mihomo files in {folder}")
    changes = {}
    for path in converters:
        src = path.read_text(encoding="utf-8")
        marker = "return resultConfig;"
        if src.count(marker) != 1 or script.count("function main(config)") != 1:
            raise ValueError(f"Unexpected converter layout: {path}")
        helper = script.replace("function main(config)", "function applyVergeRouting(config)")
        changes[path] = src.replace(marker, "return applyVergeRouting(resultConfig);") + "\n" + helper
    for path in profiles:
        src = path.read_text(encoding="utf-8")
        prefix, sep, tail = src.partition("\nproxy-groups:")
        if not sep:
            raise ValueError(f"Missing proxy-groups: {path}")
        data = yaml.safe_load(sep + tail)
        if list(data) != list(KEYS):
            raise ValueError(f"Unexpected trailing sections: {path}")
        result = subprocess.run(
            ["node", "-e", script + "\nprocess.stdout.write(JSON.stringify(main(JSON.parse(require('fs').readFileSync(0,'utf8')))))"],
            input=json.dumps(data), text=True, capture_output=True)
        if result.returncode:
            raise ValueError(f"{path}: {result.stderr}")
        rendered = json.loads(result.stdout)
        changes[path] = prefix + "\n" + yaml.safe_dump(rendered, sort_keys=False, allow_unicode=True, width=4096)
    for path, content in changes.items():
        path.write_text(content, encoding="utf-8")


if __name__ == "__main__":
    build(Path(sys.argv[1]))
