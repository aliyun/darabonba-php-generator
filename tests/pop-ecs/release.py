"""Exercise the generated ECS package after release metadata changes."""
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

here = Path(__file__).resolve().parent
env = dict(os.environ, NO_PROXY="127.0.0.1,localhost", no_proxy="127.0.0.1,localhost")


def run(*args, cwd=None):
    subprocess.run(list(map(str, args)), cwd=cwd, env=env, check=True)


def check(version, *args):
    env["ECS_EXPECTED_PV"] = version
    run("node", here / "header.js", *sys.argv[1:], *args)


with tempfile.TemporaryDirectory() as folder:
    temp = Path(folder)
    product = temp / "product"
    shutil.copytree(here.parent / "output/pop-ecs", product,
                    ignore=shutil.ignore_patterns("vendor", "bin", "obj", ".build", ".git"))

    manifest = product / "composer.json"
    package = json.loads(manifest.read_text())
    for version in ("4.2.1", "4.2.2"):
        package["version"] = version
        manifest.write_text(json.dumps(package))
        run("composer", "install", "--no-interaction", "--no-scripts", "--no-plugins",
            "--no-dev", cwd=product)
        check(version, "php", here / "main.php", product / "vendor/autoload.php")
