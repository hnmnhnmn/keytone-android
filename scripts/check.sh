#!/bin/sh
cd "$(dirname "$0")/.." || exit 1
export JAVA_HOME="${KEYTONE_JAVA_HOME:-$HOME/Library/Java/JavaVirtualMachines/ms-21.0.8/Contents/Home}"
log=.check/check.log
mkdir -p .check
./gradlew ${*:-testDebugUnitTest :app:assembleDebug} --console=plain > "$log" 2>&1
code=$?
grep -E "^e: |FAILED|went wrong|BUILD|Error:|Exception" "$log" | head -40
[ $code -eq 0 ] && echo PASS || echo "FAIL (log: $log)"
exit $code
