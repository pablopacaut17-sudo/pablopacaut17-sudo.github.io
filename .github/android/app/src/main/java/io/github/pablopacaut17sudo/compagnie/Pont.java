package io.github.pablopacaut17sudo.compagnie;

import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import androidx.activity.ComponentActivity;
import androidx.core.content.FileProvider;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.Locale;

/** Ce que le téléphone sait faire et pas une page : la voix, l'écran allumé, le plein écran, le partage d'une photo. */
final class Pont {
    private final ComponentActivity ecran;
    private TextToSpeech voix;
    private boolean prete;
    private String langue = "";

    Pont(ComponentActivity ecran) {
        this.ecran = ecran;
    }

    @JavascriptInterface
    public void parler(String texte, String lang, float vitesse, float volume) {
        ecran.runOnUiThread(() -> {
            if (voix == null) {
                // La voix met un instant à démarrer : la première phrase part dès qu'elle est prête
                voix = new TextToSpeech(ecran.getApplicationContext(), etat -> {
                    prete = etat == TextToSpeech.SUCCESS;
                    ecran.runOnUiThread(() -> dire(texte, lang, vitesse, volume));
                });
            } else dire(texte, lang, vitesse, volume);
        });
    }

    private void dire(String texte, String lang, float vitesse, float volume) {
        if (voix == null || !prete) return;
        if (!langue.equals(lang)) {
            if (voix.setLanguage(Locale.forLanguageTag(lang)) < TextToSpeech.LANG_AVAILABLE) {
                langue = "";
                return;
            }
            langue = lang;
        }
        voix.setSpeechRate(vitesse);
        Bundle r = new Bundle();
        r.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, volume);
        voix.speak(texte, TextToSpeech.QUEUE_ADD, r, "jeu");
    }

    @JavascriptInterface
    public void taire() {
        ecran.runOnUiThread(() -> {
            if (voix != null) voix.stop();
        });
    }

    /** En vol : plein écran et écran toujours allumé. */
    @JavascriptInterface
    public void vol(boolean oui) {
        ecran.runOnUiThread(() -> {
            WindowInsetsControllerCompat c = WindowCompat.getInsetsController(ecran.getWindow(), ecran.getWindow().getDecorView());
            if (oui) {
                ecran.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                c.hide(WindowInsetsCompat.Type.systemBars());
            } else {
                ecran.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                c.show(WindowInsetsCompat.Type.systemBars());
            }
        });
    }

    /** Ouvre le menu de partage du téléphone avec la photo. */
    @JavascriptInterface
    public void photo(String base64) {
        try {
            File dossier = new File(ecran.getCacheDir(), "photos");
            if (!dossier.isDirectory() && !dossier.mkdirs()) return;
            File f = new File(dossier, "mon-avion.jpg");
            try (FileOutputStream s = new FileOutputStream(f)) {
                s.write(Base64.decode(base64, Base64.DEFAULT));
            }
            Uri u = FileProvider.getUriForFile(ecran, ecran.getPackageName() + ".photos", f);
            Intent i = new Intent(Intent.ACTION_SEND).setType("image/jpeg").putExtra(Intent.EXTRA_STREAM, u)
                    .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            i.setClipData(ClipData.newRawUri("", u));
            ouvrir(i);
        } catch (IOException | IllegalArgumentException ignore) {
            // pas de place ou image illisible : le jeu continue
        }
    }

    @JavascriptInterface
    public void texte(String t) {
        ouvrir(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t));
    }

    private void ouvrir(Intent i) {
        ecran.runOnUiThread(() -> {
            try {
                ecran.startActivity(Intent.createChooser(i, null));
            } catch (ActivityNotFoundException ignore) {
                // aucune application pour partager
            }
        });
    }

    void fin() {
        if (voix != null) voix.shutdown();
        voix = null;
    }
}
