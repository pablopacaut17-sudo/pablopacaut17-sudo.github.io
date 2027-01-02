package io.github.pablopacaut17sudo.compagnie;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.activity.ComponentActivity;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.SystemBarStyle;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.webkit.WebViewAssetLoader;

/** Le jeu entier est contenu dans l'application : il s'ouvre sans connexion. */
public class MainActivity extends ComponentActivity {
    private static final String HOTE = WebViewAssetLoader.DEFAULT_DOMAIN;
    private static final String ACCUEIL = "https://" + HOTE + "/assets/index.html";
    private WebView page;
    private Pont pont;
    private boolean relance;

    @Override
    protected void onCreate(Bundle etat) {
        super.onCreate(etat);
        EdgeToEdge.enable(this, SystemBarStyle.dark(Color.TRANSPARENT), SystemBarStyle.dark(Color.TRANSPARENT));
        // Version d'essai seulement : permet au test automatique de lire la page
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        page = new WebView(this);
        page.setBackgroundColor(Color.rgb(11, 22, 34));
        setContentView(page);

        // La page reste entre la barre d'état et la barre de navigation, et remonte avec le clavier
        android.view.View cadre = findViewById(android.R.id.content);
        cadre.setBackgroundColor(Color.rgb(11, 22, 34));
        ViewCompat.setOnApplyWindowInsetsListener(cadre, (v, zones) -> {
            Insets i = zones.getInsets(WindowInsetsCompat.Type.systemBars()
                    | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsetsCompat.CONSUMED;
        });

        WebSettings r = page.getSettings();
        r.setUserAgentString(r.getUserAgentString() + " CreeTaCompagnieAerienne/1.0");
        r.setJavaScriptEnabled(true);
        r.setDomStorageEnabled(true);
        r.setAllowFileAccess(false);
        r.setAllowContentAccess(false);
        r.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        r.setMediaPlaybackRequiresUserGesture(false);
        page.setWebChromeClient(new WebChromeClient());
        pont = new Pont(this);
        page.addJavascriptInterface(pont, "Tel");

        final WebViewAssetLoader fichiers = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        page.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest q) {
                return fichiers.shouldInterceptRequest(q.getUrl());
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                // Mémoire pleine ou carte graphique en panne : on rouvre le jeu, la partie est enregistrée
                relance = true;
                recreate();
                return true;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest q) {
                Uri u = q.getUrl();
                if (HOTE.equals(u.getHost())) return false;
                // Les liens extérieurs s'ouvrent dans le navigateur, jamais dans le jeu
                if ("https".equals(u.getScheme()) || "mailto".equals(u.getScheme())) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, u));
                    } catch (ActivityNotFoundException ignore) {
                        // aucun navigateur installé
                    }
                }
                return true;
            }
        });

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                page.evaluateJavascript("window.retourAppli?window.retourAppli():null", rep -> {
                    if ("true".equals(rep)) return;
                    if ("null".equals(rep)) page.loadUrl(ACCUEIL);
                    else moveTaskToBack(true);
                });
            }
        });

        if (etat == null || page.restoreState(etat) == null) page.loadUrl(ACCUEIL);
    }

    @Override
    protected void onSaveInstanceState(Bundle etat) {
        super.onSaveInstanceState(etat);
        if (!relance) page.saveState(etat);
    }

    @Override
    protected void onPause() {
        super.onPause();
        pont.taire();
        page.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        page.onResume();
    }

    @Override
    protected void onDestroy() {
        pont.fin();
        page.destroy();
        super.onDestroy();
    }
}
