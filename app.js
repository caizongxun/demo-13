/* ==========================================================================
   SOLARIS ALPINE — Multi-Page Sanctuary Engine (Zero Dependencies)
   ========================================================================== */
(function () {
  "use strict";

  const THEME_KEY = "sa_theme_v1";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Cross-Page Persistent Theme Switcher (3 Themes)
     ------------------------------------------------------------------------ */
  const themeBtns = Array.from(document.querySelectorAll("[data-theme-choice]"));

  function applyTheme(theme) {
    const valid = ["snow-linen", "pine-mist", "hearth-night"].includes(theme) ? theme : "snow-linen";
    document.documentElement.setAttribute("data-theme", valid);
    try {
      localStorage.setItem(THEME_KEY, valid);
    } catch (_) {}
    themeBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.themeChoice === valid ? "true" : "false");
    });
  }

  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.themeChoice));
  });
  applyTheme(document.documentElement.getAttribute("data-theme") || "snow-linen");

  /* ------------------------------------------------------------------------
     2. Designed Page Transitions (Snow-Mist Veil Fallback + bfcache Safety)
     ------------------------------------------------------------------------ */
  const veil = document.getElementById("pageVeil");
  window.addEventListener("pageshow", () => {
    if (veil) veil.classList.remove("is-active");
  });

  if (veil && !reducedMotion) {
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (
        href.startsWith("#") ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        link.target === "_blank" ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey
      ) {
        return;
      }
      if (href.includes(".html")) {
        e.preventDefault();
        veil.classList.add("is-active");
        window.setTimeout(() => {
          window.location.href = href;
        }, 220);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById("menuBtn");
  const drawer = document.getElementById("mobileDrawer");
  const drawerClose = document.getElementById("drawerClose");
  const drawerBackdrop = document.getElementById("drawerBackdrop");

  function setDrawer(open) {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      drawerClose && drawerClose.focus();
    } else {
      menuBtn.focus();
    }
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => setDrawer(!drawer.classList.contains("is-open")));
    drawerClose && drawerClose.addEventListener("click", () => setDrawer(false));
    drawerBackdrop && drawerBackdrop.addEventListener("click", () => setDrawer(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) setDrawer(false);
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll-Driven Alpenglow Contour Illumination & Hero Subtle Parallax
     ------------------------------------------------------------------------ */
  const heroImg = document.getElementById("heroLodgeImg");
  const glowBand = document.getElementById("alpenglowBand");
  const glowPhrases = Array.from(document.querySelectorAll(".glow-phrase"));
  const ridgePath = document.getElementById("ridgeContourPath");
  let ridgeLen = 0;
  if (ridgePath && typeof ridgePath.getTotalLength === "function") {
    ridgeLen = ridgePath.getTotalLength();
    ridgePath.style.strokeDasharray = String(ridgeLen);
    ridgePath.style.strokeDashoffset = reducedMotion ? "0" : String(ridgeLen);
  }

  let ticking = false;
  function onScroll() {
    ticking = false;
    if (reducedMotion) return;
    const vh = window.innerHeight || 800;
    const sy = window.scrollY || 0;

    if (heroImg && sy < vh * 1.2) {
      const shift = Math.min(sy * 0.04, 24);
      heroImg.style.transform = "scale(1.04) translate3d(0, " + shift.toFixed(1) + "px, 0)";
    }

    if (glowBand && glowPhrases.length) {
      const rect = glowBand.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (vh * 0.68)));
      if (ridgePath && ridgeLen) {
        ridgePath.style.strokeDashoffset = (ridgeLen * (1 - progress)).toFixed(1);
      }
      glowPhrases.forEach((phrase, idx) => {
        const start = idx * 0.24;
        const local = Math.max(0, Math.min(1, (progress - start) / 0.42));
        phrase.style.setProperty("--glow", Math.round(local * 100) + "%");
      });
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  onScroll();

  /* ------------------------------------------------------------------------
     5. IntersectionObserver Soft Photo & Card Reveals
     ------------------------------------------------------------------------ */
  const reveals = Array.from(document.querySelectorAll(".reveal-soft, .photo-reveal"));
  if (!reducedMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     6. Animated In-Page Tabs (suites.html)
     ------------------------------------------------------------------------ */
  const tabsShell = document.getElementById("sanctuaryTabs");
  const tabSlider = document.getElementById("tabSlider");
  const tabBtns = Array.from(document.querySelectorAll(".tab-btn"));
  const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));

  function positionTabSlider(btn) {
    if (!tabSlider || !tabsShell || !btn || window.innerWidth <= 640) return;
    const shellRect = tabsShell.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    tabSlider.style.width = btnRect.width + "px";
    tabSlider.style.transform = "translateX(" + (btnRect.left - shellRect.left - 6) + "px)";
  }

  function activateTab(targetId, activeBtn) {
    tabBtns.forEach((b) => b.setAttribute("aria-selected", b === activeBtn ? "true" : "false"));
    tabPanels.forEach((p) => p.classList.toggle("is-active", p.id === targetId));
    positionTabSlider(activeBtn);
  }

  if (tabBtns.length) {
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.tabTarget, btn));
    });
    window.addEventListener("resize", () => {
      const current = tabBtns.find((b) => b.getAttribute("aria-selected") === "true");
      if (current) positionTabSlider(current);
    });
    window.requestAnimationFrame(() => positionTabSlider(tabBtns[0]));
  }

  /* ------------------------------------------------------------------------
     7. Alpine Stay & Elevation Configurator + Form (reserve.html)
     ------------------------------------------------------------------------ */
  const SUITES = {
    larch: { name: "Larch Horizon Suite", rate: 680, area: "64 m²" },
    hearth: { name: "Granite Hearth Loft", rate: 840, area: "82 m²" },
    engadin: { name: "Engadin Corner Residence", rate: 1050, area: "108 m²" },
    summit: { name: "Summit Penthouse Chalet", rate: 1480, area: "152 m²" },
  };

  const SEASONS = {
    winter: { label: "Winter Powder", mult: 1.15, sky: "#D8C5B8", peak: "#A85E42", note: "Direct ski-in trail & 38°C outdoor steam" },
    spring: { label: "Spring Thaw", mult: 1.0, sky: "#CEDBD5", peak: "#3E6B5B", note: "Quiet alpine meadows & mineral baths" },
    autumn: { label: "Golden Larch", mult: 1.08, sky: "#E4CFAF", peak: "#B5733C", note: "Amber larch forests & ridge walks" },
  };

  const ADDONS = {
    thermal: { name: "Private Dusk Thermal Session", price: 180 },
    guide: { name: "Engadin Ridge / Ski Guide", price: 320 },
    tasting: { name: "Chef's Hearth Tasting Menu", price: 240 },
    transfer: { name: "St. Moritz Private Transfer", price: 140 },
  };

  const cfgRoot = document.getElementById("stayConfigurator");
  if (cfgRoot) {
    const params = new URLSearchParams(window.location.search);
    const initSuite = SUITES[params.get("suite")] ? params.get("suite") : "hearth";

    const state = {
      suite: initSuite,
      season: "winter",
      nights: 4,
      guests: 2,
      addons: new Set(["thermal"]),
    };

    const suiteBtns = Array.from(document.querySelectorAll(".choice-btn[data-suite]"));
    const seasonBtns = Array.from(document.querySelectorAll(".season-btn[data-season]"));
    const nightsSlider = document.getElementById("nightsSlider");
    const nightsLabel = document.getElementById("nightsLabel");
    const guestMinus = document.getElementById("guestMinus");
    const guestPlus = document.getElementById("guestPlus");
    const guestCountEl = document.getElementById("guestCount");
    const addonBtns = Array.from(document.querySelectorAll(".addon-toggle[data-addon]"));

    const skyPath = document.getElementById("elevSky");
    const peakPath = document.getElementById("elevPeak");
    const seasonNoteEl = document.getElementById("seasonNote");
    const bdSuiteEl = document.getElementById("bdSuite");
    const bdSeasonEl = document.getElementById("bdSeason");
    const bdAddonsEl = document.getElementById("bdAddons");
    const bdTotalEl = document.getElementById("bdTotal");
    const hiddenStayInput = document.getElementById("stayDossierInput");

    function renderConfig() {
      const s = SUITES[state.suite];
      const sea = SEASONS[state.season];
      const nightly = Math.round(s.rate * sea.mult);
      const roomSubtotal = nightly * state.nights;
      const extraGuestFee = state.guests > 2 ? (state.guests - 2) * 120 * state.nights : 0;
      let addonSum = 0;
      state.addons.forEach((k) => {
        if (ADDONS[k]) addonSum += ADDONS[k].price;
      });
      const total = roomSubtotal + extraGuestFee + addonSum;

      if (nightsLabel) nightsLabel.textContent = state.nights + " nights";
      if (guestCountEl) guestCountEl.textContent = state.guests + (state.guests === 1 ? " guest" : " guests");
      if (skyPath) skyPath.setAttribute("fill", sea.sky);
      if (peakPath) peakPath.setAttribute("fill", sea.peak);
      if (seasonNoteEl) seasonNoteEl.textContent = sea.label + " · " + sea.note;

      if (bdSuiteEl) bdSuiteEl.textContent = "CHF " + roomSubtotal.toLocaleString("en-US");
      if (bdSeasonEl) bdSeasonEl.textContent = extraGuestFee > 0 ? "CHF " + extraGuestFee.toLocaleString("en-US") : "Included";
      if (bdAddonsEl) bdAddonsEl.textContent = "CHF " + addonSum.toLocaleString("en-US");
      if (bdTotalEl) bdTotalEl.textContent = "CHF " + total.toLocaleString("en-US");

      if (hiddenStayInput) {
        hiddenStayInput.value =
          s.name + " · " + state.nights + " nights (" + sea.label + ", " + state.guests + " guests) — CHF " + total.toLocaleString("en-US");
      }

      suiteBtns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.suite === state.suite ? "true" : "false"));
      seasonBtns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.season === state.season ? "true" : "false"));
      addonBtns.forEach((b) => b.setAttribute("aria-pressed", state.addons.has(b.dataset.addon) ? "true" : "false"));
    }

    suiteBtns.forEach((b) =>
      b.addEventListener("click", () => {
        state.suite = b.dataset.suite;
        renderConfig();
      })
    );
    seasonBtns.forEach((b) =>
      b.addEventListener("click", () => {
        state.season = b.dataset.season;
        renderConfig();
      })
    );
    if (nightsSlider) {
      nightsSlider.addEventListener("input", () => {
        state.nights = Number(nightsSlider.value);
        renderConfig();
      });
    }
    if (guestMinus) {
      guestMinus.addEventListener("click", () => {
        state.guests = Math.max(1, state.guests - 1);
        renderConfig();
      });
    }
    if (guestPlus) {
      guestPlus.addEventListener("click", () => {
        state.guests = Math.min(4, state.guests + 1);
        renderConfig();
      });
    }
    addonBtns.forEach((b) =>
      b.addEventListener("click", () => {
        const k = b.dataset.addon;
        if (state.addons.has(k)) state.addons.delete(k);
        else state.addons.add(k);
        renderConfig();
      })
    );

    renderConfig();

    const form = document.getElementById("reserveForm");
    const statusEl = document.getElementById("reserveStatus");
    if (form && statusEl) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = (document.getElementById("guestName").value || "").trim();
        const email = (document.getElementById("guestEmail").value || "").trim();
        if (name.length < 2) {
          statusEl.className = "form-status is-error";
          statusEl.textContent = "Please enter your full name so our concierge can prepare your itinerary.";
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          statusEl.className = "form-status is-error";
          statusEl.textContent = "Please provide a valid email address for your confirmation dossier.";
          return;
        }
        statusEl.className = "form-status is-success";
        statusEl.textContent =
          "Reservation inquiry received for " +
          name +
          ": " +
          (hiddenStayInput ? hiddenStayInput.value : "Solaris Alpine Stay") +
          ". Our Engadin concierge responds within two hours.";
        form.reset();
        renderConfig();
      });
    }
  }
})();
