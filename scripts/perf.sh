#!/bin/sh
adb="$HOME/Library/Android/sdk/platform-tools/adb"
app=com.mapdev.keytone
ime=$("$adb" shell settings get secure default_input_method | tr -d '\r')
for i in 1 2 3 4 5; do
    "$adb" shell am force-stop $app
    sleep 1
    "$adb" shell am start -W -n $app/.MainActivity | grep TotalTime
    sleep 2
done
"$adb" shell ime set "$ime" > /dev/null
"$adb" shell dumpsys window | grep -q "mCurrentFocus.*$app" || { echo "Keytone is not in front"; exit 1; }
"$(dirname "$0")/ui.sh" tap "${1:-Keyboards}" > /dev/null
sleep 2
"$adb" shell dumpsys gfxinfo $app reset > /dev/null
for i in 1 2 3 4 5 6 7 8; do
    "$adb" shell input swipe 540 1500 540 600 160
    sleep 1
done
"$adb" shell dumpsys gfxinfo $app | grep -E "Total frames|Janky frames:|percentile" | head -6
