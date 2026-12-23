#!/usr/bin/env python3
import glob, os, re, sys

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
ENTRY = re.compile(r'<(string|plurals) name="(\w+)"([^>]*)>(.*?)</\1>', re.S)
PLACEHOLDER = re.compile(r"%(?:\d\$)?[ds]")


def entries(path):
    found = ENTRY.findall(open(path, encoding="utf-8").read())
    return {name: set(PLACEHOLDER.findall(body)) for _, name, extra, body in found if "translatable" not in extra}


locales = sorted(os.path.basename(d) for d in glob.glob("app/src/main/res/values-*"))
problems = []
for source in glob.glob("app/src/main/res/values/strings.xml") + glob.glob("*/*/src/main/res/values/strings.xml") + glob.glob("keyboard/src/main/res/values/strings.xml"):
    base = entries(source)
    for locale in locales:
        path = source.replace("/values/", f"/{locale}/")
        translated = entries(path) if os.path.exists(path) else {}
        for name in base.keys() ^ translated.keys():
            problems.append(f"{path}: {name} is {'missing' if name in base else 'not in values'}")
        for name in base.keys() & translated.keys():
            if base[name] != translated[name]:
                problems.append(f"{path}: {name} has other placeholders")
print("\n".join(problems[:40]))
print(f"{'FAIL' if problems else 'PASS'} ({len(locales) + 1} languages)")
sys.exit(bool(problems))
