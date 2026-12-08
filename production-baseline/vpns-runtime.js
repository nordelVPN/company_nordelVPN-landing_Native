/* NordelVPN Live Platform Runtime Enhancement (Track 17 — #R2-33, #R2-46..#R2-50) */
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__VPNS_RUNTIME_ACTIVE__) return;
  window.__VPNS_RUNTIME_ACTIVE__ = true;

  var BRAND = "nordel";
  var BRAND_NAME = "NordelVPN";
  var ACCENT = "#19578d";
  var SURFACE = "rgba(25, 87, 141, 0.08)";
  var STORAGE_PREFIX = BRAND + "-vpn-portal";
  var HW_KEY = STORAGE_PREFIX + ":hardware_id";
  var REF_KEY = STORAGE_PREFIX + ":ref_code";
  var AUTO_PROMO_KEY = STORAGE_PREFIX + ":auto_promo";
  var ATTR_KEY = "vpn-attribution:v1:" + BRAND;

  function getLang() {
    var raw = (document.documentElement && document.documentElement.lang) || "en";
    return raw.slice(0, 2).toLowerCase() === "ru" ? "ru" : "en";
  }

  function getSavedAutoPromo() {
    try {
      var raw = JSON.parse(window.localStorage.getItem(AUTO_PROMO_KEY) || "null");
      if (raw && raw.code && (!raw.expiresAt || raw.expiresAt > Date.now())) {
        return raw;
      }
    } catch (_) {}
    return null;
  }

  function prefillPromoInputs(code) {
    if (!code || typeof document === "undefined") return;
    document.querySelectorAll('input[name="promo_code"], input[name="code"], [data-promo-input], #promo-code').forEach(function (inp) {
      if (inp && !inp.value) {
        inp.value = code;
      }
    });
  }

  function renderAutoPromoBadge() {
    if (typeof document === "undefined" || !document.body) return;
    var promo = getSavedAutoPromo();
    var existing = document.querySelector("[data-vpns-auto-promo-badge]");
    if (existing) existing.remove();
    if (!promo || !promo.code) return;

    prefillPromoInputs(promo.code);

    var lang = getLang();
    var benefitText = "";
    if (promo.bonus_type === "discount_percent" && promo.value) {
      benefitText = lang === "ru"
        ? ("−" + promo.value + "% автоматически учтётся при оформлении")
        : ("−" + promo.value + "% auto-applied at checkout");
    } else if (promo.value) {
      benefitText = lang === "ru"
        ? ("+" + promo.value + " дн. бонуса при оформлении")
        : ("+" + promo.value + " bonus days at checkout");
    } else {
      benefitText = lang === "ru" ? "активирован для вашего аккаунта" : "activated for your account";
    }

    var badgeBar = document.createElement("div");
    badgeBar.setAttribute("data-vpns-auto-promo-badge", "true");
    badgeBar.setAttribute("data-promo-code", promo.code);
    badgeBar.style.cssText = "position:relative;z-index:9999;background:#0f2942;color:#ffffff;border-bottom:1px solid rgba(255,255,255,0.16);padding:9px 16px;text-align:center;font-size:13.5px;font-weight:600;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px;";

    var labelSpan = document.createElement("span");
    labelSpan.textContent = lang === "ru"
      ? ("🎁 Промокод партнёра активирован:")
      : ("🎁 Partner offer activated:");
    badgeBar.appendChild(labelSpan);

    var codePill = document.createElement("code");
    codePill.textContent = promo.code;
    codePill.style.cssText = "padding:2px 9px;border-radius:6px;background:" + ACCENT + ";color:" + (BRAND === "n1x" ? "#0d0c12" : "#ffffff") + ";font-weight:800;letter-spacing:0.04em;";
    badgeBar.appendChild(codePill);

    var subSpan = document.createElement("span");
    subSpan.style.opacity = "0.9";
    subSpan.textContent = "(" + benefitText + ")";
    badgeBar.appendChild(subSpan);

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "×";
    closeBtn.setAttribute("aria-label", lang === "ru" ? "Скрыть уведомление" : "Dismiss");
    closeBtn.style.cssText = "border:none;background:transparent;color:#ffffff;font-size:17px;line-height:1;cursor:pointer;opacity:0.75;padding:0 4px;";
    closeBtn.addEventListener("click", function () {
      badgeBar.remove();
    });
    badgeBar.appendChild(closeBtn);

    var shell = document.querySelector("[data-page-shell]") || document.body;
    shell.insertBefore(badgeBar, shell.firstChild);
  }

  function getOrCreateHardwareId() {
    try {
      var existing = window.localStorage.getItem(HW_KEY);
      if (existing && existing.length >= 12) return existing;
      var generated = "web_" + BRAND + "_" + (window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID().replace(/-/g, "") : (Date.now().toString(36) + Math.random().toString(36).slice(2, 14)));
      window.localStorage.setItem(HW_KEY, generated);
      return generated;
    } catch (_) {
      return "web_" + BRAND + "_ephemeral";
    }
  }

  var hardwareId = getOrCreateHardwareId();

  // 1. Capture ?ref=, ?promo=, and ?ac= / ?attribution_context= (Track 18 Vanity Links & Auto-Promo)
  (function captureReferralAndAttribution() {
    try {
      var url = new URL(window.location.href);
      var ref = url.searchParams.get("ref") || url.searchParams.get("referral");
      if (ref && /^[A-Za-z0-9_-]{2,64}$/.test(ref.trim())) {
        window.localStorage.setItem(REF_KEY, ref.trim().toLowerCase());
      }
      var directPromo = url.searchParams.get("promo") || url.searchParams.get("coupon");
      if (directPromo && /^[A-Za-z0-9_-]{2,64}$/.test(directPromo.trim())) {
        window.localStorage.setItem(AUTO_PROMO_KEY, JSON.stringify({
          code: directPromo.trim().toUpperCase(),
          bonus_type: null,
          value: null,
          expiresAt: Date.now() + 30 * 86400 * 1000
        }));
      }
      var ac = url.searchParams.get("ac") || url.searchParams.get("attribution_context");
      if (!ac) {
        // Fallback if the site's primary bundle already stripped ?attribution_context into localStorage
        try {
          var existingAttrStr = window.localStorage.getItem(ATTR_KEY) || "";
          var m = /ac_[A-Za-z0-9]{40}/.exec(existingAttrStr);
          if (m && !getSavedAutoPromo()) ac = m[0];
        } catch (_) {}
      }
      if (ac && /^ac_[A-Za-z0-9]{20,64}$/.test(ac.trim())) {
        var cleanAc = ac.trim();
        var expMs = Date.now() + 30 * 86400 * 1000;
        window.localStorage.setItem(ATTR_KEY, JSON.stringify({ context: cleanAc, expiresAt: expMs }));
        window.fetch("/api/v1/public/" + encodeURIComponent(BRAND) + "/attribution/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Brand-Slug": BRAND },
          body: JSON.stringify({ attribution_context: cleanAc })
        })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (confirmed) {
            if (!confirmed) return;
            window.localStorage.setItem(ATTR_KEY, JSON.stringify({
              context: cleanAc,
              slug: confirmed.slug || null,
              subtag: confirmed.subtag || null,
              expiresAt: expMs
            }));
            if (confirmed.partner_code) {
              window.localStorage.setItem(REF_KEY, String(confirmed.partner_code).toLowerCase());
            }
            if (confirmed.auto_promo && confirmed.auto_promo.code) {
              window.localStorage.setItem(AUTO_PROMO_KEY, JSON.stringify({
                code: String(confirmed.auto_promo.code).toUpperCase(),
                bonus_type: confirmed.auto_promo.bonus_type || "discount_percent",
                value: confirmed.auto_promo.value || null,
                slug: confirmed.slug || null,
                subtag: confirmed.subtag || null,
                expiresAt: expMs
              }));
              renderAutoPromoBadge();
            }
          })
          .catch(function () {});

        // Clean attribution_context query param from browser URL bar cleanly
        try {
          url.searchParams.delete("attribution_context");
          url.searchParams.delete("ac");
          if (window.history && window.history.replaceState) {
            var cleanHref = url.pathname + (url.search ? url.search : "") + (url.hash || "");
            window.history.replaceState(null, "", cleanHref);
          }
        } catch (_) {}
      }
    } catch (_) {}
  })();

  // Intercept same-origin fetch for /register, /checkout & /wishlist to attach ref_code, auto_promo & hardware_id
  var origFetch = window.fetch ? window.fetch.bind(window) : null;
  if (origFetch) {
    window.fetch = function (input, init) {
      try {
        var urlStr = typeof input === "string" ? input : (input && input.url ? input.url : "");
        if (init && init.method && String(init.method).toUpperCase() === "POST" && typeof init.body === "string") {
          if (urlStr.indexOf("/api/v1/portal/auth/register") !== -1 || urlStr.indexOf("/api/v1/portal/checkout") !== -1 || urlStr.indexOf("/wishlist") !== -1) {
            var parsed = JSON.parse(init.body);
            if (parsed && typeof parsed === "object") {
              if (!parsed.hardware_id) parsed.hardware_id = hardwareId;
              if (!parsed.hardwareId) parsed.hardwareId = hardwareId;
              var savedRef = null;
              try { savedRef = window.localStorage.getItem(REF_KEY); } catch (_) {}
              if (savedRef && !parsed.ref_code) {
                parsed.ref_code = savedRef;
                parsed.referral_code = savedRef;
              }
              var savedAttr = null;
              try {
                savedAttr = JSON.parse(window.localStorage.getItem(ATTR_KEY) || "null");
                if (savedAttr && savedAttr.context && savedAttr.expiresAt > Date.now() && !parsed.attribution_context) {
                  parsed.attribution_context = savedAttr.context;
                }
              } catch (_) {}
              var savedPromo = getSavedAutoPromo();
              if (savedPromo && savedPromo.code) {
                if (urlStr.indexOf("/api/v1/portal/checkout") !== -1 && !parsed.promo_code && !parsed.promo_redemption_id) {
                  parsed.promo_code = savedPromo.code;
                }
                if (urlStr.indexOf("/wishlist") !== -1) {
                  var extraWlMeta = { auto_promo_code: savedPromo.code };
                  if (savedAttr && savedAttr.subtag) extraWlMeta.subtag = savedAttr.subtag;
                  parsed.meta = Object.assign({}, parsed.meta || {}, extraWlMeta);
                }
              }
              init = Object.assign({}, init, { body: JSON.stringify(parsed) });
            }
          }
        }
      } catch (_) {}
      return origFetch(input, init);
    };
  }

  function getPortalToken() {
    try { return window.localStorage.getItem(STORAGE_PREFIX + ":token"); } catch (_) { return null; }
  }

  function formatLimitFeatures(plan, lang) {
    var items = [];
    var devs = Number(plan.device_limit) || 5;
    items.push(lang === "ru" ? ("До " + devs + " устройств") : ("Up to " + devs + " devices"));
    if (plan.speed_limit_mbps && Number(plan.speed_limit_mbps) > 0) {
      items.push(lang === "ru" ? ("До " + plan.speed_limit_mbps + " Мбит/с") : ("Up to " + plan.speed_limit_mbps + " Mbps"));
    } else {
      items.push(lang === "ru" ? "Безлимитная скорость" : "Unlimited speed");
    }
    if (plan.traffic_quota_gb && Number(plan.traffic_quota_gb) > 0) {
      items.push(lang === "ru" ? (plan.traffic_quota_gb + " ГБ трафика") : (plan.traffic_quota_gb + " GB traffic"));
    } else {
      items.push(lang === "ru" ? "Безлимитный трафик" : "Unlimited traffic");
    }
    if (plan.allow_p2p) {
      items.push(lang === "ru" ? "P2P разрешён" : "P2P supported");
    }
    return items;
  }

  function formatDuration(days, lang) {
    var d = Number(days) || 30;
    if (d % 365 === 0) {
      var y = d / 365;
      return lang === "ru" ? ("/ " + (y === 1 ? "1 год" : y + " г.")) : ("/ " + (y === 1 ? "12 months" : (y * 12) + " months"));
    }
    if (d % 30 === 0) {
      var m = d / 30;
      return lang === "ru" ? ("/ " + m + " мес.") : ("/ " + m + (m === 1 ? " month" : " months"));
    }
    return lang === "ru" ? ("/ " + d + " дн.") : ("/ " + d + " days");
  }

  // 2. Live Top Promo Banner (#R2-48)
  function loadSiteConfigAndPromoBanner() {
    if (!origFetch) return;
    origFetch("/api/v1/public/" + encodeURIComponent(BRAND) + "/site-config", {
      headers: { Accept: "application/json", "X-Brand-Slug": BRAND }
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cfg) {
        if (!cfg || !cfg.promo_banner || !cfg.promo_banner.enabled) return;
        var lang = getLang();
        var text = lang === "ru" ? (cfg.promo_banner.text_ru || cfg.promo_banner.textRu || cfg.promo_banner.text_en) : (cfg.promo_banner.text_en || cfg.promo_banner.textEn || cfg.promo_banner.text_ru);
        if (!text) return;
        var cta = lang === "ru" ? (cfg.promo_banner.cta_label_ru || cfg.promo_banner.ctaLabelRu || "Подробнее") : (cfg.promo_banner.cta_label_en || cfg.promo_banner.ctaLabelEn || "View offer");
        var code = cfg.promo_banner.promo_code || cfg.promo_banner.promoCode || null;

        var existing = document.querySelector("[data-vpns-promo-banner]");
        if (existing) existing.remove();

        var bar = document.createElement("div");
        bar.setAttribute("data-vpns-promo-banner", "true");
        bar.style.cssText = "background:" + ACCENT + ";color:" + (BRAND === "n1x" ? "#0d0c12" : "#ffffff") + ";padding:8px 16px;text-align:center;font-size:14px;font-weight:600;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px;z-index:999;";
        var span = document.createElement("span");
        span.textContent = text;
        bar.appendChild(span);
        if (code) {
          var badge = document.createElement("code");
          badge.textContent = code;
          badge.style.cssText = "padding:2px 8px;border-radius:6px;background:rgba(0,0,0,0.18);cursor:pointer;";
          badge.title = lang === "ru" ? "Скопировать промокод" : "Copy promo code";
          badge.addEventListener("click", function () {
            if (navigator.clipboard) navigator.clipboard.writeText(code).catch(function () {});
          });
          bar.appendChild(badge);
        }
        var link = document.createElement("a");
        link.href = document.getElementById("pricing") ? "#pricing" : (document.getElementById("plans") ? "#plans" : "./index.html#pricing");
        link.textContent = cta + " →";
        link.style.cssText = "color:inherit;text-decoration:underline;font-weight:700;";
        bar.appendChild(link);
        document.body.insertBefore(bar, document.body.firstChild);
      })
      .catch(function () {});
  }

  // 3. Dynamic Constructor Plans & Limits (#R2-47)
  function syncDynamicPlans() {
    if (!origFetch) return;
    origFetch("/api/v1/public/" + encodeURIComponent(BRAND) + "/plans", {
      headers: { Accept: "application/json", "X-Brand-Slug": BRAND }
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        var plans = data && Array.isArray(data.plans) ? data.plans : [];
        if (!plans.length) return;
        var lang = getLang();

        // Update account.html plan <select>
        document.querySelectorAll("[data-account-plan-select]").forEach(function (sel) {
          var prevVal = sel.value;
          sel.innerHTML = "";
          plans.forEach(function (p) {
            var opt = document.createElement("option");
            opt.value = p.plan_code;
            var eur = (Number(p.price_minor || 0) / 100).toFixed(p.price_minor % 100 === 0 ? 0 : 2);
            opt.textContent = p.name + " — €" + eur + " (" + (Number(p.device_limit) || 5) + (lang === "ru" ? " устр." : " dev.") + ")";
            sel.appendChild(opt);
          });
          if (plans.some(function (p) { return p.plan_code === prevVal; })) sel.value = prevVal;
        });

        // Update wishlist/order radio switcher if present
        var switcher = document.querySelector("[data-plan-switcher]");
        if (switcher) {
          switcher.innerHTML = "";
          plans.forEach(function (p, idx) {
            var eur = "€" + (Number(p.price_minor || 0) / 100).toFixed(p.price_minor % 100 === 0 ? 0 : 2);
            var lbl = document.createElement("label");
            lbl.className = "wishlist-plan-option";
            var inp = document.createElement("input");
            inp.type = "radio";
            inp.name = "plan_code";
            inp.value = p.plan_code;
            if (idx === Math.min(1, plans.length - 1)) inp.checked = true;
            var nm = document.createElement("span");
            nm.className = "wishlist-plan-option__name";
            nm.textContent = p.name + " (" + (Number(p.device_limit) || 5) + (lang === "ru" ? " устр." : " dev") + ")";
            var pr = document.createElement("strong");
            pr.className = "wishlist-plan-option__price";
            pr.textContent = eur;
            lbl.appendChild(inp);
            lbl.appendChild(document.createTextNode(" "));
            lbl.appendChild(nm);
            lbl.appendChild(document.createTextNode(" "));
            lbl.appendChild(pr);
            switcher.appendChild(lbl);
          });
        }

        // Update landing page cards (.plans in Nordel, or existing [data-checkout-plan] / [data-select-plan] cards)
        var nordelGrid = document.querySelector("#pricing .plans");
        if (nordelGrid) {
          nordelGrid.innerHTML = "";
          plans.forEach(function (p) {
            var eurNum = Number(p.price_minor || 0) / 100;
            var eur = "€" + eurNum.toFixed(p.price_minor % 100 === 0 ? 0 : 2);
            var card = document.createElement("article");
            card.className = "plan";
            var h3 = document.createElement("h3");
            h3.textContent = p.name;
            var pPrice = document.createElement("p");
            pPrice.className = "plan-price";
            var st = document.createElement("strong");
            st.textContent = eur;
            var per = document.createElement("span");
            per.textContent = " " + formatDuration(p.duration_days, lang);
            pPrice.appendChild(st);
            pPrice.appendChild(per);
            var btn = document.createElement("button");
            btn.className = "button button--secondary";
            btn.type = "button";
            btn.setAttribute("data-wishlist-open", "");
            btn.setAttribute("data-checkout-plan", p.plan_code);
            btn.textContent = (lang === "ru" ? "Выбрать тариф" : "Choose plan") + " ↗";
            var ul = document.createElement("ul");
            formatLimitFeatures(p, lang).forEach(function (feat) {
              var li = document.createElement("li");
              li.textContent = feat;
              ul.appendChild(li);
            });
            card.appendChild(h3);
            card.appendChild(pPrice);
            card.appendChild(btn);
            card.appendChild(ul);
            nordelGrid.appendChild(card);
          });
        } else {
          // Update feature lists on Luni / N1X / Kuni plan cards matching plan_code or index
          var planButtons = document.querySelectorAll("[data-checkout-plan], [data-select-plan], [data-plan]");
          planButtons.forEach(function (btn, idx) {
            var code = btn.getAttribute("data-checkout-plan") || btn.getAttribute("data-select-plan") || btn.getAttribute("data-plan");
            var plan = plans.find(function (x) { return x.plan_code === code; }) || plans[idx];
            if (!plan) return;
            var card = btn.closest("article, .plan-card, .pricing-card, .card");
            if (!card) return;
            var ul = card.querySelector("ul");
            if (ul) {
              ul.innerHTML = "";
              formatLimitFeatures(plan, lang).forEach(function (feat) {
                var li = document.createElement("li");
                li.textContent = feat;
                ul.appendChild(li);
              });
            }
          });
        }
      })
      .catch(function () {});
  }

  // 4. Direct OS-Aware App Downloads (#R2-46)
  function buildDownloadPackages() {
    var ua = (window.navigator && window.navigator.userAgent) || "";
    var primaryOs = /Android/i.test(ua) ? "android" : /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ? "ios" : /Mac OS X|Macintosh/i.test(ua) ? "macos" : /Windows/i.test(ua) ? "windows" : /Linux/i.test(ua) ? "linux" : "macos";
    var items = [
      { id: "macos", label: "macOS (Apple Silicon & Intel .dmg)", href: "/releases/nordel/installers/nordel-1.0.0-macos.dmg" },
      { id: "windows", label: "Windows 10/11 x64 (.exe)", href: "/releases/nordel/installers/nordel-setup-1.0.0-win64.exe" },
      { id: "android", label: "Android & Android TV (.apk)", href: "/releases/nordel/installers/nordel-universal-release.apk" },
      { id: "linux", label: "Linux Debian/Ubuntu (.deb)", href: "/releases/nordel/installers/nordel_1.0.0_amd64.deb" },
      { id: "chrome", label: "Chrome / Edge / Brave (.zip)", href: "/releases/nordel/browser-extensions/nordel-chromium.zip" },
      { id: "firefox", label: "Firefox Add-on (.zip)", href: "/releases/nordel/browser-extensions/nordel-firefox.zip" }
    ];
    items.sort(function (a, b) { return (a.id === primaryOs ? -1 : b.id === primaryOs ? 1 : 0); });
    return { primaryOs: primaryOs, items: items };
  }

  function injectDownloadsWidget() {
    var anchor = document.getElementById("pricing") || document.getElementById("plans");
    if (!anchor) return;

    var lang = getLang();
    var section = document.getElementById("downloads");
    if (section && section.dataset.language === lang) return;

    var ru = lang === "ru";
    var copy = ru ? {
      label: "ПРИЛОЖЕНИЯ",
      title: "NordelVPN <em>на ваших устройствах.</em>",
      intro: "Выберите платформу и скачайте приложение. Для устройств Apple используйте импорт по QR-коду из личного кабинета.",
      download: "Скачать",
      account: "Открыть личный кабинет",
      extensions: "Расширения для браузера",
      platforms: ["Windows 10 и 11 · x64", "Apple Silicon и Intel", "iPhone, iPad и Apple TV", "Телефоны и Android TV", "Debian и Ubuntu · amd64"]
    } : {
      label: "APPS & DOWNLOADS",
      title: "NordelVPN <em>on your devices.</em>",
      intro: "Choose your platform and download the app. On Apple mobile and TV devices, import your connection with a QR code from your account.",
      download: "Download",
      account: "Open your account",
      extensions: "Browser extensions",
      platforms: ["Windows 10 and 11 · x64", "Apple Silicon and Intel", "iPhone, iPad, and Apple TV", "Phones and Android TV", "Debian and Ubuntu · amd64"]
    };
    var downloads = buildDownloadPackages();
    var packages = downloads.items;
    var screens = '<span class="nd-device__screen"><i></i><b>nordel</b></span>';
    var cards = [
      { id: "windows", name: "Windows", type: "laptop", format: "EXE" },
      { id: "macos", name: "macOS", type: "laptop", format: "DMG" },
      { id: "ios", name: "iOS", type: "phone" },
      { id: "android", name: "Android", type: "phone", format: "APK" },
      { id: "linux", name: "Linux", type: "laptop", format: "DEB" }
    ];
    var recommended = downloads.primaryOs;
    var cardMarkup = cards.map(function (card, index) {
      var installer = packages.find(function (item) { return item.id === card.id; });
      var actionClass = "nd-downloads__action" + (card.id === recommended ? " nd-downloads__action--primary" : "");
      var action = installer
        ? '<a class="' + actionClass + '" href="' + installer.href + '" download aria-label="' + copy.download + ' ' + card.name + ' (' + card.format + ')">↓ ' + copy.download + '<span>' + card.format + '</span></a>'
        : '<a class="' + actionClass + '" href="./account.html">' + copy.account + '<span aria-hidden="true">→</span></a>';
      return '<article class="nd-downloads__card"><h3>' + card.name + '</h3><p>' + copy.platforms[index] + '</p>'
        + '<div class="nd-downloads__art" aria-hidden="true"><div class="nd-device nd-device--' + card.type + '">' + screens + '</div></div>' + action + '</article>';
    }).join("");

    if (!section) {
      section = document.createElement("section");
      section.id = "downloads";
      section.className = "nd-downloads";
      section.setAttribute("data-vpns-downloads", "true");
      section.setAttribute("aria-labelledby", "downloads-title");
      var stylesheet = document.createElement("link");
      stylesheet.rel = "stylesheet";
      stylesheet.href = "./nordel-downloads.css";
      document.head.appendChild(stylesheet);
      anchor.before(section);
    }

    section.dataset.language = lang;
    section.innerHTML = '<div class="nd-downloads__hero"><div class="nd-downloads__intro"><p class="nd-downloads__eyebrow">' + copy.label
      + '</p><h2 id="downloads-title">' + copy.title + '</h2><p class="nd-downloads__lead">' + copy.intro
      + '</p></div><div class="nd-downloads__hero-art" aria-hidden="true"><div class="nd-device nd-device--monitor">' + screens
      + '</div><div class="nd-device nd-device--laptop">' + screens + '</div><div class="nd-device nd-device--phone">' + screens
      + '</div></div></div><div class="nd-downloads__grid">' + cardMarkup
      + '</div><div class="nd-downloads__extensions"><h3>' + copy.extensions + '</h3>'
      + packages.filter(function (item) { return item.id === "chrome" || item.id === "firefox"; }).map(function (item) {
        return '<a href="' + item.href + '" download><span aria-hidden="true">↓</span> ' + item.label + '</a>';
      }).join("") + '</div>';
  }

  // 5. Account Dashboard Upgrades: iOS QR (#R2-33), TV Pairing, Ticket Thread & Delete Account (#R2-50)
  function enhanceAccountDashboard() {
    var vpnPanel = document.getElementById("panel-vpn-access");
    var devPanel = document.getElementById("panel-devices");
    var secPanel = document.getElementById("panel-security");
    var supPanel = document.getElementById("panel-support") || document.getElementById("panel-help") || secPanel;
    if (!vpnPanel && !devPanel && !secPanel) return;

    var token = getPortalToken();
    if (!token || !origFetch) return;
    var lang = getLang();
    var authHeaders = {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
      "X-Brand-Slug": BRAND
    };

    // 5A. iOS / iPadOS / Apple TV Subscription URL + SVG QR + Downloads inside #panel-vpn-access
    origFetch("/api/v1/portal/me", { headers: authHeaders })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (me) {
        if (!me) return;
        // Sync dynamic device limit counter
        var maxDev = (me.entitlement && me.entitlement.maxDevices) || (me.subscription && me.subscription.device_limit) || 5;
        document.querySelectorAll("[data-devices-count], [data-sdk-devices-count]").forEach(function (el) {
          var used = String(el.textContent || "0").split("/")[0].trim() || "0";
          el.textContent = used + " / " + maxDev;
        });

        var iosUrl = me.ios_subscription_url || (me.subscription && me.subscription.ios_subscription_url) || null;
        var qrDataUrl = me.ios_subscription_qr_data_url || null;
        if (vpnPanel && iosUrl && !vpnPanel.querySelector("[data-vpns-ios-card]")) {
          var card = document.createElement("div");
          card.setAttribute("data-vpns-ios-card", "true");
          card.style.cssText = "margin-top:1.25rem;padding:1.25rem;border-radius:14px;border:1px solid rgba(128,128,128,0.25);background:" + SURFACE + ";display:grid;gap:0.85rem;";
          var title = document.createElement("h3");
          title.style.margin = "0";
          title.textContent = lang === "ru"
            ? "iOS / iPadOS / Apple TV — Подписка в 1 клик и QR-код"
            : "iOS / iPadOS / Apple TV — 1-Click Subscription & QR Code";
          var desc = document.createElement("p");
          desc.style.cssText = "margin:0;font-size:0.88rem;opacity:0.85;";
          desc.textContent = lang === "ru"
            ? "Отсканируйте QR-код камерой iPhone / iPad или нажмите кнопку быстрого импорта в бесплатные клиенты Sing-Box, Streisand или v2RayTun."
            : "Scan the QR code on your iPhone / iPad or tap a 1-click import button for Sing-Box, Streisand, or v2RayTun.";

          var row = document.createElement("div");
          row.style.cssText = "display:flex;flex-wrap:wrap;gap:16px;align-items:center;";
          if (qrDataUrl) {
            var img = document.createElement("img");
            img.src = qrDataUrl;
            img.width = 148;
            img.height = 148;
            img.alt = "iOS VPN Subscription QR";
            img.style.cssText = "border-radius:10px;background:#fff;padding:6px;border:1px solid rgba(0,0,0,0.1);";
            row.appendChild(img);
          }

          var controls = document.createElement("div");
          controls.style.cssText = "flex:1;min-width:240px;display:grid;gap:8px;";
          var urlInput = document.createElement("input");
          urlInput.type = "text";
          urlInput.readOnly = true;
          urlInput.value = iosUrl;
          urlInput.style.cssText = "width:100%;padding:8px 10px;border-radius:8px;border:1px solid rgba(128,128,128,0.35);font-family:monospace;font-size:0.8rem;background:transparent;color:inherit;";
          controls.appendChild(urlInput);

          var btns = document.createElement("div");
          btns.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;";
          var copyBtn = document.createElement("button");
          copyBtn.type = "button";
          copyBtn.textContent = lang === "ru" ? "Скопировать ссылку" : "Copy Subscription URL";
          copyBtn.style.cssText = "padding:7px 12px;border-radius:8px;border:1px solid " + ACCENT + ";background:" + ACCENT + ";color:" + (BRAND === "n1x" ? "#0d0c12" : "#fff") + ";font-weight:600;cursor:pointer;";
          copyBtn.addEventListener("click", function () {
            if (navigator.clipboard) navigator.clipboard.writeText(iosUrl).catch(function () {});
            copyBtn.textContent = lang === "ru" ? "✓ Скопировано" : "✓ Copied";
          });
          btns.appendChild(copyBtn);

          var deepLinks = [
            { label: "Sing-Box ↗", href: "sing-box://import-remote-profile?url=" + encodeURIComponent(iosUrl + "?format=singbox") + "#" + encodeURIComponent(BRAND_NAME) },
            { label: "Streisand ↗", href: "streisand://import/" + iosUrl + "?format=uri" },
            { label: "v2RayTun ↗", href: "v2raytun://import/" + iosUrl + "?format=uri" }
          ];
          deepLinks.forEach(function (dlItem) {
            var a = document.createElement("a");
            a.href = dlItem.href;
            a.textContent = dlItem.label;
            a.style.cssText = "padding:7px 11px;border-radius:8px;border:1px solid rgba(128,128,128,0.35);text-decoration:none;color:inherit;font-size:0.82rem;font-weight:600;";
            btns.appendChild(a);
          });
          controls.appendChild(btns);
          row.appendChild(controls);

          card.appendChild(title);
          card.appendChild(desc);
          card.appendChild(row);
          vpnPanel.appendChild(card);
        }
      })
      .catch(function () {});

    // 5B. Android TV 6-Character Pairing inside #panel-devices (#R2-50)
    if (devPanel && !devPanel.querySelector("[data-vpns-tv-pair-form]")) {
      var tvBox = document.createElement("form");
      tvBox.setAttribute("data-vpns-tv-pair-form", "true");
      tvBox.style.cssText = "margin-top:1.25rem;padding:1.1rem;border-radius:14px;border:1px solid rgba(128,128,128,0.25);background:" + SURFACE + ";display:flex;flex-wrap:wrap;gap:10px;align-items:center;";
      var tvLabel = document.createElement("strong");
      tvLabel.textContent = lang === "ru" ? "Привязать Android TV по 6-значному коду:" : "Pair Android TV with 6-character code:";
      var tvInput = document.createElement("input");
      tvInput.type = "text";
      tvInput.maxLength = 7;
      tvInput.placeholder = "AB29K4";
      tvInput.required = true;
      tvInput.style.cssText = "width:130px;padding:8px 10px;border-radius:8px;border:1px solid rgba(128,128,128,0.35);text-transform:uppercase;letter-spacing:0.12em;font-weight:700;background:transparent;color:inherit;";
      var tvBtn = document.createElement("button");
      tvBtn.type = "submit";
      tvBtn.textContent = lang === "ru" ? "Подключить ТВ" : "Pair TV";
      tvBtn.style.cssText = "padding:8px 14px;border-radius:8px;border:none;background:" + ACCENT + ";color:" + (BRAND === "n1x" ? "#0d0c12" : "#fff") + ";font-weight:600;cursor:pointer;";
      var tvMsg = document.createElement("span");
      tvMsg.style.fontSize = "0.85rem";
      tvBox.appendChild(tvLabel);
      tvBox.appendChild(tvInput);
      tvBox.appendChild(tvBtn);
      tvBox.appendChild(tvMsg);
      tvBox.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var clean = tvInput.value.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
        if (clean.length !== 6) {
          tvMsg.textContent = lang === "ru" ? "Введите 6 символов с экрана ТВ." : "Enter the 6-character TV code.";
          return;
        }
        origFetch("/v1/client/tv-pair/confirm", {
          method: "POST",
          headers: authHeaders,
          body: JSON.stringify({ pairCode: clean })
        })
          .then(function (r) { return r.json().then(function (j) { return { status: r.status, body: j }; }); })
          .then(function (res) {
            if (res.status === 200) {
              tvMsg.textContent = lang === "ru" ? "✓ Телевизор успешно привязан!" : "✓ Android TV paired!";
              tvInput.value = "";
            } else {
              tvMsg.textContent = (res.body && (res.body.error || res.body.message)) || "Pairing failed";
            }
          })
          .catch(function () {
            tvMsg.textContent = lang === "ru" ? "Ошибка сети." : "Network error.";
          });
      });
      devPanel.appendChild(tvBox);
    }

    // 5C. Support Ticket Thread & Two-Way Replies (#R2-50)
    function loadTicketThreads() {
      if (!supPanel) return;
      var container = supPanel.querySelector("[data-vpns-tickets-list]");
      if (!container) {
        container = document.createElement("div");
        container.setAttribute("data-vpns-tickets-list", "true");
        container.style.cssText = "margin-top:1.25rem;display:grid;gap:10px;";
        supPanel.appendChild(container);
      }
      origFetch("/api/v1/portal/support/tickets", { headers: authHeaders })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
          var tickets = data && Array.isArray(data.tickets) ? data.tickets : [];
          container.innerHTML = "";
          if (!tickets.length) return;
          var hdr = document.createElement("h3");
          hdr.style.margin = "0.25rem 0";
          hdr.textContent = lang === "ru" ? "Мои обращения в поддержку" : "My Support Tickets";
          container.appendChild(hdr);

          tickets.forEach(function (t) {
            var box = document.createElement("div");
            box.style.cssText = "padding:12px;border-radius:12px;border:1px solid rgba(128,128,128,0.25);background:" + SURFACE + ";display:grid;gap:8px;";
            var top = document.createElement("div");
            top.style.cssText = "display:flex;justify-content:space-between;gap:8px;font-size:0.88rem;";
            var stStrong = document.createElement("strong");
            stStrong.textContent = t.subject;
            var stBadge = document.createElement("span");
            stBadge.textContent = t.status;
            stBadge.style.opacity = "0.75";
            top.appendChild(stStrong);
            top.appendChild(stBadge);
            box.appendChild(top);

            var msgs = Array.isArray(t.messages) && t.messages.length ? t.messages : [{ sender: "client", text: t.message, createdAt: t.createdAt }];
            msgs.forEach(function (m) {
              var bubble = document.createElement("div");
              bubble.style.cssText = "padding:7px 10px;border-radius:8px;font-size:0.84rem;background:" + (m.sender === "support" ? "rgba(37,99,235,0.14)" : "rgba(128,128,128,0.10)") + ";";
              var who = document.createElement("div");
              who.style.cssText = "font-size:0.72rem;opacity:0.72;margin-bottom:2px;";
              who.textContent = (m.sender === "support" ? (lang === "ru" ? "Поддержка" : "Support") : (lang === "ru" ? "Вы" : "You")) + " · " + String(m.createdAt || "").slice(0, 16).replace("T", " ");
              var txt = document.createElement("div");
              txt.textContent = m.text;
              bubble.appendChild(who);
              bubble.appendChild(txt);
              box.appendChild(bubble);
            });

            if (t.status !== "closed") {
              var replyForm = document.createElement("form");
              replyForm.style.cssText = "display:flex;gap:8px;";
              var replyInp = document.createElement("input");
              replyInp.type = "text";
              replyInp.required = true;
              replyInp.minLength = 2;
              replyInp.placeholder = lang === "ru" ? "Написать ответ..." : "Write a reply...";
              replyInp.style.cssText = "flex:1;padding:7px 10px;border-radius:8px;border:1px solid rgba(128,128,128,0.35);background:transparent;color:inherit;";
              var replyBtn = document.createElement("button");
              replyBtn.type = "submit";
              replyBtn.textContent = lang === "ru" ? "Отправить" : "Reply";
              replyBtn.style.cssText = "padding:7px 12px;border-radius:8px;border:none;background:" + ACCENT + ";color:" + (BRAND === "n1x" ? "#0d0c12" : "#fff") + ";font-weight:600;cursor:pointer;";
              replyForm.appendChild(replyInp);
              replyForm.appendChild(replyBtn);
              replyForm.addEventListener("submit", function (ev) {
                ev.preventDefault();
                var textVal = replyInp.value.trim();
                if (textVal.length < 2) return;
                origFetch("/api/v1/portal/support/tickets/" + encodeURIComponent(t.uuid || t.id) + "/reply", {
                  method: "POST",
                  headers: authHeaders,
                  body: JSON.stringify({ message: textVal })
                }).then(function (r) {
                  if (r.ok) {
                    replyInp.value = "";
                    loadTicketThreads();
                  }
                }).catch(function () {});
              });
              box.appendChild(replyForm);
            }
            container.appendChild(box);
          });
        })
        .catch(function () {});
    }
    loadTicketThreads();

    var supForm = document.querySelector("[data-support-form]");
    if (supForm) {
      supForm.addEventListener("submit", function () {
        setTimeout(loadTicketThreads, 900);
      });
    }

    // 5D. Account Deletion with Confirmation (#R2-50)
    if (secPanel && !secPanel.querySelector("[data-vpns-delete-account-btn]")) {
      var delWrap = document.createElement("div");
      delWrap.style.cssText = "margin-top:1.5rem;padding-top:1rem;border-top:1px solid rgba(220,38,38,0.28);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;";
      var delNote = document.createElement("span");
      delNote.style.cssText = "font-size:0.84rem;opacity:0.8;";
      delNote.textContent = lang === "ru"
        ? "Безвозвратное удаление аккаунта и отзыв всех активных VPN-устройств."
        : "Permanently delete your account and revoke all active VPN devices.";
      var delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.setAttribute("data-vpns-delete-account-btn", "true");
      delBtn.textContent = lang === "ru" ? "Удалить аккаунт" : "Delete Account";
      delBtn.style.cssText = "padding:7px 14px;border-radius:8px;border:1px solid #dc2626;background:transparent;color:#dc2626;font-weight:600;cursor:pointer;";
      delBtn.addEventListener("click", function () {
        var confirmMsg = lang === "ru"
          ? "Удалить аккаунт без возможности восстановления? Все ключи и подписки будут немедленно отозваны."
          : "Permanently delete your account? All VPN keys and subscriptions will be revoked immediately.";
        if (!window.confirm(confirmMsg)) return;
        origFetch("/api/v1/portal/account", {
          method: "DELETE",
          headers: authHeaders
        }).then(function (r) {
          if (r.ok) {
            try { window.localStorage.removeItem(STORAGE_PREFIX + ":token"); } catch (_) {}
            window.location.replace("./index.html");
          }
        }).catch(function () {});
      });
      delWrap.appendChild(delNote);
      delWrap.appendChild(delBtn);
      secPanel.appendChild(delWrap);
    }
  }

  function initAll() {
    renderAutoPromoBadge();
    loadSiteConfigAndPromoBanner();
    syncDynamicPlans();
    injectDownloadsWidget();
    enhanceAccountDashboard();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
  document.addEventListener("languagechange", function () {
    renderAutoPromoBadge();
    loadSiteConfigAndPromoBanner();
    syncDynamicPlans();
    injectDownloadsWidget();
  });
})();
