// Google Tag, GA4 e Google Ads com Consent Mode v2 (implementação básica).
// Os identificadores são públicos. Variáveis de ambiente podem substituir os fallbacks.
(() => {
  const env = window.STARRP_ENV || {};
  const GTM_ID = String(env.GTM_ID || "GTM-MZ2997RP").trim();
  const GA4_ID = String(env.GA4_ID || "G-SVJDX6YMXQ").trim();
  const ADS_ID = String(env.GOOGLE_ADS_ID || "").trim();
  const ADS_CONVERSION_LABEL = String(env.GOOGLE_ADS_CONVERSION_LABEL || "").trim();
  const CONSENT_KEY = "starrp-consent-v2";
  const validId = (value, pattern) => pattern.test(value);
  const hasGtm = validId(GTM_ID, /^GTM-[A-Z0-9]+$/);
  const hasGa4 = validId(GA4_ID, /^G-[A-Z0-9]+$/);
  const hasAds = validId(ADS_ID, /^AW-[A-Z0-9]+$/);
  const primaryId = hasGtm ? GTM_ID : hasGa4 ? GA4_ID : hasAds ? ADS_ID : "";
  const LINKER_DOMAINS = ["starrp.com.br", "rp.star.dev.br"];
  let loaded = false;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  const readConsent = () => {
    try { return localStorage.getItem(CONSENT_KEY); } catch (_) { return null; }
  };
  const saveConsent = (value) => {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (_) { /* Navegação privada pode bloquear o storage. */ }
  };
  const consentState = (granted) => ({
    analytics_storage: granted ? "granted" : "denied",
    ad_storage: granted ? "granted" : "denied",
    ad_user_data: granted ? "granted" : "denied",
    ad_personalization: granted ? "granted" : "denied",
  });

  function loadGoogleTag() {
    if (loaded || !primaryId) return;
    loaded = true;
    window.gtag("set", "linker", { domains: LINKER_DOMAINS, accept_incoming: true });
    window.gtag("js", new Date());
    if (hasGa4 && primaryId !== GA4_ID) window.gtag("config", GA4_ID);
    if (hasAds && primaryId !== ADS_ID) window.gtag("config", ADS_ID);

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(primaryId)}`;
    script.dataset.starrpGoogleTag = "true";
    document.head.appendChild(script);
  }

  function updateConsent(granted) {
    window.gtag("consent", "update", consentState(granted));
    if (granted) loadGoogleTag();
  }

  function removeBanner() {
    document.querySelector("[data-cookie-banner]")?.remove();
  }

  function showBanner() {
    removeBanner();
    const bar = document.createElement("div");
    bar.className = "cookie-bar";
    bar.dataset.cookieBanner = "true";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", "Preferências de cookies");
    bar.innerHTML = `<p>Com sua permissão, usamos cookies para medir visitas e campanhas. Leia a <a href="/privacidade.html">Política de Privacidade</a>.</p>
      <div class="cookie-actions"><button class="btn btn-outline" type="button" data-consent="no">Recusar</button><button class="btn btn-primary" type="button" data-consent="ok">Aceitar</button></div>`;
    bar.addEventListener("click", (event) => {
      const choice = event.target.dataset?.consent;
      if (!choice) return;
      saveConsent(choice);
      updateConsent(choice === "ok");
      removeBanner();
    });
    document.body.appendChild(bar);
  }

  function trackEvent(name, params = {}) {
    if (readConsent() !== "ok" || !loaded) return;
    window.gtag("event", name, params);
  }

  function trackAdsConversion() {
    if (!hasAds || !ADS_CONVERSION_LABEL) return;
    trackEvent("conversion", { send_to: `${ADS_ID}/${ADS_CONVERSION_LABEL}` });
  }

  function init() {
    if (!primaryId) return;
    const choice = readConsent();
    if (choice === "ok") {
      updateConsent(true);
    } else if (choice === "no") {
      updateConsent(false);
    } else {
      showBanner();
    }
    document.querySelectorAll("[data-cookie-settings]").forEach((button) => {
      button.addEventListener("click", showBanner);
    });
  }

  const hasConsent = () => readConsent() === "ok";

  window.StarrpAnalytics = { init, openPreferences: showBanner, trackEvent, trackAdsConversion, hasConsent };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
