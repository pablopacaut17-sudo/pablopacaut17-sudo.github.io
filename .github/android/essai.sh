#!/bin/bash
# Installe l'application, la lance, et garde des images de l'écran. Échoue si elle plante.
set -e
A=io.github.pablopacaut17sudo.compagnie; mkdir -p /tmp/essai
adb install -r .github/android/app/build/outputs/apk/debug/app-debug.apk
photo(){ adb exec-out screencap -p > /tmp/essai/$1.png; }
touche(){ # touche l'élément dont le texte est donné
  adb shell uiautomator dump /sdcard/v.xml >/dev/null 2>&1 || true; adb shell cat /sdcard/v.xml > /tmp/essai/v.xml
  P=$(python3 - "$1" <<'P'
import re,sys
t=open('/tmp/essai/v.xml',encoding='utf8').read()
m=[x for x in re.findall(r'(?:text|content-desc)="([^"]*)"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"',t) if sys.argv[1] in x[0]]
if m:x=m[-1];print((int(x[1])+int(x[3]))//2,(int(x[2])+int(x[4]))//2)
P
)
  echo "« $1 » : $P"; [ -n "$P" ] && adb shell input tap $P; sleep 3; }
adb logcat -c; adb shell am start -W -n $A/.MainActivity; sleep 12; photo 1-accueil
adb shell input swipe 500 1800 500 500 300; sleep 2; photo 2-bas
touche "Jouer sans compte"; photo 3-creation
touche "Fonder"; sleep 3; photo 4-jeu
touche "Avions"; photo 5-avions
adb shell input keyevent BACK; sleep 2; photo 6-retour
# Sans connexion
adb shell am force-stop $A; adb shell svc wifi disable; adb shell svc data disable; sleep 3
adb shell am start -W -n $A/.MainActivity; sleep 8; photo 7-hors-ligne
adb logcat -d > /tmp/essai/journal.txt
adb shell pidof $A
! grep -A12 "FATAL EXCEPTION" /tmp/essai/journal.txt | grep "$A"
