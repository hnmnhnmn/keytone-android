#!/bin/sh
A="$HOME/Library/Android/sdk/platform-tools/adb"
dump() { $A shell "uiautomator dump /sdcard/keytone-ui.xml >/dev/null; cat /sdcard/keytone-ui.xml; rm /sdcard/keytone-ui.xml"; }
case "$1" in
  shot) $A shell dumpsys window | grep mCurrentFocus | grep -q keytone || { echo "Keytone is not in front"; exit 1; }
        mkdir -p "$(dirname "$0")/../.check"; f="$(dirname "$0")/../.check/$2.png"; $A exec-out screencap -p > "$f"; sips -Z 900 "$f" > /dev/null ;;
  *) dump | python3 -c '
import re,sys,subprocess
nodes=[(m[1] or m[2],list(map(int,m[3:7]))) for m in (re.search(r"text=\"([^\"]*)\".*?content-desc=\"([^\"]*)\".*?bounds=\"\[(\d+),(\d+)\]\[(\d+),(\d+)\]",n) and [0]+list(re.search(r"text=\"([^\"]*)\".*?content-desc=\"([^\"]*)\".*?bounds=\"\[(\d+),(\d+)\]\[(\d+),(\d+)\]",n).groups()) for n in re.findall(r"<node [^>]*>",sys.stdin.read())) if m and (m[1] or m[2])]
if sys.argv[1]=="list":
    for t,b in nodes: print(t,b)
else:
    hit=[b for t,b in nodes if t==sys.argv[2]]
    if not hit: sys.exit("not found: "+sys.argv[2])
    b=hit[0]; subprocess.run([sys.argv[3],"shell","input","tap",str((b[0]+b[2])//2),str((b[1]+b[3])//2)])
' "$1" "$2" "$A" ;;
esac
