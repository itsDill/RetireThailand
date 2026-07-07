(function () {
  var CONSENT_KEY = "cookieConsent";
  var GA_ID = "G-MQD603YK7V";
  var ADSENSE_CLIENT = "ca-pub-2456627863532019";
  var STYLE_ID = "cookie-consent-global-style";

  function getConsent() {
    return localStorage.getItem(CONSENT_KEY);
  }

  function setConsent(value) {
    localStorage.setItem(CONSENT_KEY, value);
  }

  function applyConsent(value) {
    setConsent(value);
    if (value === "accepted") {
      enableTracking();
    }
  }

  function loadScript(src, attrs) {
    if (document.querySelector('script[src="' + src + '"]')) {
      return;
    }
    var s = document.createElement("script");
    s.src = src;
    s.async = true;
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        s.setAttribute(key, attrs[key]);
      });
    }
    document.head.appendChild(s);
  }

  function enableAnalytics() {
    loadScript("https://www.googletagmanager.com/gtag/js?id=" + GA_ID);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", GA_ID, { anonymize_ip: true });
  }

  function enableAds() {
    loadScript(
      "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
        ADSENSE_CLIENT,
      { crossorigin: "anonymous" },
    );
  }

  function enableTracking() {
    enableAnalytics();
    enableAds();
  }

  function getRootPrefix() {
    var path = window.location.pathname;
    var clean = path.replace(/\/+$/, "");
    if (clean === "") {
      return "";
    }
    var parts = clean.split("/").filter(Boolean);
    var depth = parts.length > 0 ? parts.length - 1 : 0;
    if (depth <= 0) {
      return "";
    }
    return new Array(depth + 1).join("../");
  }

  function removeBanner() {
    var existing = document.getElementById("cookie-consent-global");
    if (existing) {
      existing.remove();
    }
  }

  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent =
      "#cookie-consent-global{position:fixed;bottom:0;left:0;right:0;z-index:2000;background:#0f2942;color:#fff;padding:14px 16px;border-top:1px solid rgba(255,255,255,.2)}" +
      ".cookie-consent-global__inner{max-width:1200px;margin:0 auto;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}" +
      ".cookie-consent-global__text{margin:0;font-size:.95rem;line-height:1.5}" +
      ".cookie-consent-global__text a{color:#ffd39f;text-decoration:underline}" +
      ".cookie-consent-global__actions{display:flex;gap:10px;flex-wrap:wrap}" +
      "#cookie-accept-btn,#cookie-decline-btn,#cookie-settings-btn{min-height:40px;padding:8px 14px;border-radius:6px;border:1px solid #d8e3ef;background:#fff;color:#0f2942;cursor:pointer;font-weight:600}" +
      "#cookie-decline-btn{background:transparent;color:#fff;border-color:#fff}" +
      "#cookie-settings-btn{background:transparent;color:#ffd39f;border-color:#ffd39f}" +
      ".cookie-settings-link{background:none;border:0;color:#ffd39f;text-decoration:underline;cursor:pointer;padding:0;font:inherit}" +
      "#cookie-preferences-modal{position:fixed;inset:0;z-index:3000;display:none}" +
      "#cookie-preferences-modal.is-open{display:block}" +
      ".cookie-preferences-modal__overlay{position:absolute;inset:0;background:rgba(0,0,0,.55)}" +
      ".cookie-preferences-modal__panel{position:relative;max-width:560px;margin:8vh auto 0;background:#fff;color:#1f2d3a;border-radius:10px;padding:20px;box-shadow:0 18px 48px rgba(0,0,0,.25)}" +
      ".cookie-preferences-modal__head{display:flex;justify-content:space-between;align-items:center;gap:10px}" +
      ".cookie-preferences-modal__head h3{margin:0;font-size:1.25rem}" +
      ".cookie-preferences-modal__close{border:0;background:none;font-size:1.6rem;line-height:1;cursor:pointer;color:#1f2d3a}" +
      ".cookie-preferences-modal__desc{margin:12px 0 16px;line-height:1.55}" +
      ".cookie-option{border:1px solid #dde5ee;border-radius:8px;padding:12px;margin-bottom:10px}" +
      ".cookie-option label{display:flex;gap:10px;align-items:flex-start;line-height:1.45;cursor:pointer}" +
      ".cookie-option input{margin-top:2px}" +
      ".cookie-option--required{background:#f7fafc}" +
      ".cookie-preferences-modal__actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}" +
      ".cookie-preferences-modal__actions button{min-height:40px;padding:8px 14px;border-radius:6px;border:1px solid #1e3a5f;background:#1e3a5f;color:#fff;cursor:pointer;font-weight:600}" +
      "#cookie-save-choice{background:#fff;color:#1e3a5f}" +
      "#cookie-pref-message{margin-top:10px;color:#2d5a87;font-size:.95rem;min-height:1.2em}" +
      "@media (max-width:700px){.cookie-consent-global__inner{align-items:flex-start}.cookie-consent-global__actions{width:100%}#cookie-accept-btn,#cookie-decline-btn,#cookie-settings-btn{flex:1}.cookie-preferences-modal__panel{margin:4vh 14px 0;padding:16px}}";

    document.head.appendChild(style);
  }

  function renderSettingsControl() {
    if (document.getElementById("cookie-settings-link")) {
      return;
    }

    var footerTarget =
      document.querySelector(".footer-bottom") ||
      document.querySelector("footer");
    if (!footerTarget) {
      return;
    }

    var holder = document.createElement("p");
    holder.style.marginTop = "0.6rem";
    holder.innerHTML =
      'Cookie preferences: <button type="button" id="cookie-settings-link" class="cookie-settings-link">Cookie Settings</button>';

    footerTarget.appendChild(holder);

    document
      .getElementById("cookie-settings-link")
      .addEventListener("click", function () {
        openPreferencesModal();
      });
  }

  function closePreferencesModal() {
    var modal = document.getElementById("cookie-preferences-modal");
    if (!modal) {
      return;
    }
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  function openPreferencesModal() {
    var modal = document.getElementById("cookie-preferences-modal");
    if (!modal) {
      return;
    }

    var consent = getConsent();
    var acceptInput = document.getElementById("cookie-choice-accept");
    var declineInput = document.getElementById("cookie-choice-decline");
    var message = document.getElementById("cookie-pref-message");

    if (message) {
      message.textContent = "";
    }

    if (consent === "accepted") {
      acceptInput.checked = true;
    } else {
      declineInput.checked = true;
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function renderPreferencesModal(prefix) {
    if (document.getElementById("cookie-preferences-modal")) {
      return;
    }

    var modal = document.createElement("div");
    modal.id = "cookie-preferences-modal";
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML =
      '<div class="cookie-preferences-modal__overlay" data-cookie-close="1"></div>' +
      '<div class="cookie-preferences-modal__panel" role="dialog" aria-modal="true" aria-label="Cookie preferences">' +
      '<div class="cookie-preferences-modal__head"><h3>Cookie Preferences</h3><button type="button" class="cookie-preferences-modal__close" id="cookie-modal-close" aria-label="Close cookie preferences">&times;</button></div>' +
      '<p class="cookie-preferences-modal__desc">Manage how we use cookies. Essential cookies are always enabled. Analytics and advertising cookies are optional. Read more in our <a href="' +
      prefix +
      'privacy.html">Privacy Policy</a>.</p>' +
      '<div class="cookie-option cookie-option--required"><label><input type="checkbox" checked disabled /> Essential cookies (always active)</label></div>' +
      '<div class="cookie-option"><label><input type="radio" name="cookie-choice" id="cookie-choice-accept" value="accepted" /> Allow analytics and advertising cookies</label></div>' +
      '<div class="cookie-option"><label><input type="radio" name="cookie-choice" id="cookie-choice-decline" value="declined" /> Use essential cookies only</label></div>' +
      '<div class="cookie-preferences-modal__actions"><button type="button" id="cookie-save-choice">Save Preferences</button><button type="button" id="cookie-accept-all">Accept All</button><button type="button" id="cookie-essential-only">Essential Only</button></div>' +
      '<p id="cookie-pref-message" aria-live="polite"></p>' +
      "</div>";

    document.body.appendChild(modal);

    document
      .getElementById("cookie-modal-close")
      .addEventListener("click", closePreferencesModal);

    modal.addEventListener("click", function (event) {
      if (
        event.target &&
        event.target.getAttribute("data-cookie-close") === "1"
      ) {
        closePreferencesModal();
      }
    });

    document
      .getElementById("cookie-save-choice")
      .addEventListener("click", function () {
        var selected = document.querySelector(
          'input[name="cookie-choice"]:checked',
        );
        var message = document.getElementById("cookie-pref-message");
        if (!selected) {
          message.textContent = "Please choose a preference before saving.";
          return;
        }

        var previous = getConsent();
        applyConsent(selected.value);
        if (previous === "accepted" && selected.value === "declined") {
          message.textContent =
            "Preferences saved. Reload the page to fully stop already loaded third-party scripts.";
          return;
        }
        closePreferencesModal();
      });

    document
      .getElementById("cookie-accept-all")
      .addEventListener("click", function () {
        applyConsent("accepted");
        closePreferencesModal();
      });

    document
      .getElementById("cookie-essential-only")
      .addEventListener("click", function () {
        var previous = getConsent();
        applyConsent("declined");
        if (previous === "accepted") {
          document.getElementById("cookie-pref-message").textContent =
            "Preferences saved. Reload the page to fully stop already loaded third-party scripts.";
          return;
        }
        closePreferencesModal();
      });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closePreferencesModal();
      }
    });
  }

  function renderBanner() {
    if (document.getElementById("cookie-consent-global")) {
      return;
    }

    var prefix = getRootPrefix();
    var wrapper = document.createElement("div");
    wrapper.id = "cookie-consent-global";
    wrapper.setAttribute("role", "region");
    wrapper.setAttribute("aria-label", "Cookie consent banner");
    wrapper.innerHTML =
      '<div class="cookie-consent-global__inner">' +
      '<p class="cookie-consent-global__text">We use analytics and advertising cookies to improve the site and support operations. You can accept or decline non-essential cookies. See our <a href="' +
      prefix +
      'privacy.html">Privacy Policy</a>.</p>' +
      '<div class="cookie-consent-global__actions">' +
      '<button type="button" id="cookie-accept-btn">Accept</button>' +
      '<button type="button" id="cookie-decline-btn">Decline</button>' +
      '<button type="button" id="cookie-settings-btn">Cookie Settings</button>' +
      "</div>" +
      "</div>";

    document.body.appendChild(wrapper);

    document
      .getElementById("cookie-accept-btn")
      .addEventListener("click", function () {
        applyConsent("accepted");
        removeBanner();
      });

    document
      .getElementById("cookie-decline-btn")
      .addEventListener("click", function () {
        applyConsent("declined");
        removeBanner();
      });

    document
      .getElementById("cookie-settings-btn")
      .addEventListener("click", function () {
        openPreferencesModal();
      });
  }

  function initConsent() {
    var prefix = getRootPrefix();
    ensureStyles();
    renderPreferencesModal(prefix);
    renderSettingsControl();
    window.openCookieSettings = openPreferencesModal;

    var consent = getConsent();

    if (consent === "accepted") {
      enableTracking();
      return;
    }

    if (consent !== "declined") {
      renderBanner();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initConsent);
  } else {
    initConsent();
  }
})();
