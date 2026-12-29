/* ==========================================================================
   Shared JS — Persistent Light/Dark Theme, ID/EN Language, Nav, Toast,
   Modals, Lightbox, Scroll Reveal & Header Elevation
   ========================================================================== */

(function () {
  const THEME_KEY = "an_portfolio_theme";
  const LANG_KEY = "an_portfolio_lang";

  window.getLang = () => localStorage.getItem(LANG_KEY) || "id";
  window.getTheme = () => localStorage.getItem(THEME_KEY) || "light";

  function applyTheme(theme) {
    if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    const btn = document.getElementById("theme-toggle");
    if (btn && window.SITE_DATA) {
      const dict = window.SITE_DATA.i18n[window.getLang()] || window.SITE_DATA.i18n.id;
      btn.textContent = theme === "dark" ? `☀️ ${dict.theme_light}` : `🌙 ${dict.theme_dark}`;
    }
  }

  function applyLang(lang) {
    if (!window.SITE_DATA) return;
    const dict = window.SITE_DATA.i18n[lang] || window.SITE_DATA.i18n.id;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    const idBtn = document.getElementById("lang-id");
    const enBtn = document.getElementById("lang-en");
    if (idBtn) idBtn.classList.toggle("active", lang === "id");
    if (enBtn) enBtn.classList.toggle("active", lang === "en");

    applyTheme(window.getTheme());

    const modal = document.getElementById("proj-modal");
    if (modal && modal.classList.contains("open")) window.closeModal();
  }

  window.toggleTheme = () => {
    const next = window.getTheme() === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  };

  window.setLang = (lang) => {
    localStorage.setItem(LANG_KEY, lang);
    applyLang(lang);
  };

  window.toggleMobileNav = () => {
    const nav = document.getElementById("mobile-nav");
    if (nav) nav.classList.toggle("open");
  };

  let toastTimer;
  window.showToast = (msg) => {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  };

  window.copyEmail = () => {
    const email = window.SITE_DATA.email;
    const msg = window.SITE_DATA.i18n[window.getLang()].toast_copied;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => window.showToast(msg)).catch(() => window.showToast(email));
    } else {
      window.showToast(email);
    }
  };

  window.openModal = (id) => {
    const modal = document.getElementById("proj-modal");
    if (!modal || !window.SITE_DATA) return;
    const data = window.SITE_DATA.modals[window.getLang()][id];
    if (!data) return;
    document.getElementById("m-eyebrow").textContent = data.eyebrow;
    document.getElementById("m-title").textContent = data.title;
    document.getElementById("m-meta").textContent = data.meta;
    document.getElementById("m-body").innerHTML = data.html;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  window.closeModal = () => {
    const modal = document.getElementById("proj-modal");
    if (modal) modal.classList.remove("open");
    document.body.style.overflow = "";
  };

  window.zoomImg = (src) => {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    if (!lb || !img) return;
    img.src = src;
    lb.classList.add("open");
  };

  window.closeLightbox = () => {
    const lb = document.getElementById("lightbox");
    if (lb) lb.classList.remove("open");
  };

  window.toggleCollapse = (id, btn) => {
    const el = document.getElementById(id);
    if (!el) return;
    const isHidden = el.classList.toggle("hidden");
    const span = btn.querySelector("span:last-child");
    if (span) {
      const en = window.getLang() === "en";
      span.textContent = isHidden ? (en ? "+ Expand" : "+ Buka") : (en ? "− Collapse" : "− Tutup");
    }
  };

  window.filterProjects = (cat, btn) => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    document.querySelectorAll("[data-proj-cat]").forEach((card) => {
      const show = cat === "all" || card.getAttribute("data-proj-cat") === cat;
      card.classList.toggle("hidden", !show);
      if (show) card.classList.add("in");
    });
  };

  window.switchTab = (tabId, btn) => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    document.querySelectorAll(".art-panel").forEach((p) => p.classList.add("hidden"));
    const target = document.getElementById("art-" + tabId);
    if (target) target.classList.remove("hidden");
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      window.closeLightbox();
      window.closeModal();
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    applyLang(window.getLang());

    // Sticky header elevation on scroll
    const header = document.querySelector(".site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // Staggered scroll reveal for cards and sections
    const targets = document.querySelectorAll("main .card, main .exp-card, main .proj-card, main .hero-panel, main .other-strip, main .card-soft:not(.art-panel)");
    targets.forEach((el, i) => {
      if (el.closest(".modal-dialog")) return;
      el.classList.add("reveal");
      el.style.transitionDelay = `${Math.min((i % 4) * 55, 180)}ms`;
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06 });
      targets.forEach((el) => {
        if (!el.closest(".modal-dialog")) io.observe(el);
      });
    } else {
      targets.forEach((el) => el.classList.add("in"));
    }

    // Auto-open modal when arriving via projects.html?open=pm
    const params = new URLSearchParams(window.location.search);
    const openId = params.get("open");
    if (openId && document.getElementById("proj-modal")) {
      window.openModal(openId);
    }
  });
})();
