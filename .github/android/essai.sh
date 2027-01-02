#!/bin/bash
# Installe l'application, joue un mois dedans, puis la relance sans connexion. Échoue si quelque chose ne marche pas.
A=io.github.pablopacaut17sudo.compagnie; mkdir -p /tmp/essai; E=.github/android/essai.mjs
rate(){ echo "ESSAI ÉCHEC $1"; timeout 20 adb devices; echo "ESSAI processus $(timeout 20 adb shell pidof $A)"; timeout 30 adb logcat -d | grep -E "FATAL|Fatal signal|am_crash|has died|lowmemorykiller|chromium" | tail -30 | cut -c1-260; timeout 30 adb logcat -d -t 60 | cut -c1-220; exit 1; }
relie(){ for i in $(seq 15); do timeout 20 adb wait-for-device; P=$(timeout 20 adb shell pidof $A 2>/dev/null | tr -d '\r'); [ -n "$P" ] && adb forward tcp:9333 localabstract:webview_devtools_remote_$P >/dev/null 2>&1 && curl -sf http://127.0.0.1:9333/json | grep -q assets/index.html && return 0; sleep 2; done; rate "page introuvable"; }
photo(){ adb exec-out screencap -p > /tmp/essai/$1.png || true; }
adb install -r .github/android/app/build/outputs/apk/debug/app-debug.apk || rate installation
adb logcat -c; adb shell am start -W -n $A/.MainActivity; relie; sleep 4; photo 1-accueil
node $E partie || rate partie; photo 2-partie
foyer(){ echo "ESSAI $1 : $(timeout 20 adb shell dumpsys window | grep -m2 -E "mCurrentFocus|mFocusedApp" | tr -d "\r" | tr "\n" " ")"; }
foyer "fenêtre avant retour"; adb shell input keyevent BACK
# un simulateur lent affiche parfois un message du système par-dessus : on le ferme et on rappuie une seule fois
node $E retour || { foyer "fenêtre après retour"; photo 2b-retour; adb shell am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS >/dev/null 2>&1; sleep 3; adb shell input keyevent BACK; node $E retour || rate retour; }
# Sans connexion : internet est coupé pour l'application seulement
adb shell input keyevent HOME; sleep 2; adb shell am force-stop $A; sleep 2; adb root; sleep 4; adb wait-for-device
U=$(adb shell dumpsys package $A | grep -oE '(appId|userId)=[0-9]+' | head -1 | cut -d= -f2); echo "ESSAI identifiant $U"
adb shell iptables -I OUTPUT -m owner --uid-owner $U -j REJECT && adb shell ip6tables -I OUTPUT -m owner --uid-owner $U -j REJECT && echo "ESSAI internet coupé pour l'application" || rate coupure
adb shell am start -W -n $A/.MainActivity; relie; P1=$P; sleep 4; relie
[ "$P1" = "$P" ] || rate "l'application s'est fermée toute seule ($P1 puis $P)"
node $E horsligne || rate horsligne; photo 3-hors-ligne
node $E vol || { echo "ESSAI vol 3D à regarder, processus $(timeout 20 adb shell pidof $A)"; timeout 30 adb logcat -d | grep -iE "Fatal signal|am_crash|has died|lowmemorykiller|Render process|GPU process|gpu_process|chromium|am_kill|backtrace|Abort message|#0[0-5] pc" | tail -40 | cut -c1-230; }; photo 4-vol
adb logcat -d > /tmp/essai/journal.txt
grep -A12 "FATAL EXCEPTION" /tmp/essai/journal.txt | grep "$A" && rate plantage
echo "ESSAI terminé"
