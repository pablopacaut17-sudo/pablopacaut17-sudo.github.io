#!/bin/bash
# Installe l'application, joue un mois dedans, puis la relance sans connexion. Échoue si quelque chose ne marche pas.
set -e
A=io.github.pablopacaut17sudo.compagnie; mkdir -p /tmp/essai
adb install -r .github/android/app/build/outputs/apk/debug/app-debug.apk
relie(){ P=$(adb shell pidof $A | tr -d '\r'); adb forward tcp:9333 localabstract:webview_devtools_remote_$P; }
photo(){ adb exec-out screencap -p > /tmp/essai/$1.png; }
adb logcat -c; adb shell am start -W -n $A/.MainActivity; sleep 10; relie; photo 1-accueil
node .github/android/essai.mjs partie; photo 2-partie
adb shell input keyevent BACK; sleep 2; node .github/android/essai.mjs retour
adb shell am force-stop $A; adb shell cmd connectivity airplane-mode enable || true; sleep 5; adb wait-for-device
adb shell ping -c 1 -W 2 8.8.8.8 >/dev/null 2>&1 && echo "ESSAI encore connecté" || echo "ESSAI téléphone sans connexion"
adb shell am start -W -n $A/.MainActivity; sleep 8; relie; node .github/android/essai.mjs horsligne; photo 3-hors-ligne
adb logcat -d > /tmp/essai/journal.txt
adb shell pidof $A
! grep -A12 "FATAL EXCEPTION" /tmp/essai/journal.txt | grep "$A"
