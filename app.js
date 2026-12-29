/* ==========================================================================
   Shared JS — Synchronized Light/Dark Theme, Full Bilingual ID/EN (incl.
   Document Title & Live Modal Re-render), Deep-Link Filters, Sticky Modal
   Prev/Next Navigation, Keyboard Accessibility & Smooth Scroll Reveal
   ========================================================================== */

(function () {
  const THEME_KEY = "an_portfolio_theme";
  const LANG_KEY = "an_portfolio_lang";
  const MODAL_ORDER = ["pm", "qa", "auto", "lkpbest", "pdam"];

  let currentModalId = null;
  let lastFocusedEl = null;

  window.getLang = () => localStorage.getItem(LANG_KEY) || "id";
  window.getTheme = () => localStorage.getItem(THEME_KEY) || "light";

  function applyTheme(theme, animate) {
    if (animate) {
      document.documentElement.classList.add("theme-switching");
      setTimeout(() => document.documentElement.classList.remove("theme-switching"), 230);
    }
    if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");

    const btn = document.getElementById("theme-toggle");
    if (btn && window.SITE_DATA) {
      const dict = window.SITE_DATA.i18n[window.getLang()] || window.SITE_DATA.i18n.id;
      const ico = btn.querySelector(".theme-ico");
      const lbl = btn.querySelector(".theme-lbl");
      const nextLbl = theme === "dark" ? dict.theme_light : dict.theme_dark;
      if (ico && lbl) {
        ico.textContent = theme === "dark" ? "☀️" : "🌙";
        lbl.textContent = nextLbl;
      } else {
        btn.textContent = theme === "dark" ? `☀️ ${nextLbl}` : `🌙 ${nextLbl}`;
      }
    }
  }

  function renderModalContent(id) {
    if (!window.SITE_DATA || !id) return false;
    const data = window.SITE_DATA.modals[window.getLang()][id];
    if (!data) return false;
    document.getElementById("m-eyebrow").textContent = data.eyebrow;
    document.getElementById("m-title").textContent = data.title;
    document.getElementById("m-meta").textContent = data.meta;
    const bodyEl = document.getElementById("m-body");
    bodyEl.innerHTML = data.html;
    bodyEl.scrollTop = 0;
    bodyEl.classList.remove("anim-in");
    void bodyEl.offsetWidth;
    bodyEl.classList.add("anim-in");
    return true;
  }

  function applyLang(lang) {
    if (!window.SITE_DATA) return;
    const dict = window.SITE_DATA.i18n[lang] || window.SITE_DATA.i18n.id;
    document.documentElement.lang = lang;

    // Update dynamic page <title>
    const page = document.body.getAttribute("data-page");
    const titleKey = page ? `page_title_${page}` : null;
    if (titleKey && dict[titleKey]) document.title = dict[titleKey];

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

    applyTheme(window.getTheme(), false);

    // Live-translate open modal instead of closing it
    const modal = document.getElementById("proj-modal");
    if (modal && modal.classList.contains("open") && currentModalId) {
      renderModalContent(currentModalId);
    }
  }

  window.toggleTheme = () => {
    const next = window.getTheme() === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next, true);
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
    if (!modal || !renderModalContent(id)) return;
    lastFocusedEl = document.activeElement;
    currentModalId = id;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  };

  window.navigateModal = (step) => {
    if (!currentModalId) return;
    const idx = MODAL_ORDER.indexOf(currentModalId);
    if (idx === -1) return;
    const nextIdx = (idx + step + MODAL_ORDER.length) % MODAL_ORDER.length;
    currentModalId = MODAL_ORDER[nextIdx];
    renderModalContent(currentModalId);
  };

  window.closeModal = () => {
    const modal = document.getElementById("proj-modal");
    if (modal) modal.classList.remove("open");
    document.body.style.overflow = "";
    currentModalId = null;
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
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

  window.filterProjects = (cat, btn) => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    else {
      const autoBtn = document.querySelector(`.filter-btn[data-cat="${cat}"]`);
      if (autoBtn) autoBtn.classList.add("active");
    }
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
    const lb = document.getElementById("lightbox");
    const modal = document.getElementById("proj-modal");
    if (e.key === "Escape") {
      if (lb && lb.classList.contains("open")) window.closeLightbox();
      else if (modal && modal.classList.contains("open")) window.closeModal();
    } else if (modal && modal.classList.contains("open") && !(lb && lb.classList.contains("open"))) {
      if (e.key === "ArrowRight") window.navigateModal(1);
      if (e.key === "ArrowLeft") window.navigateModal(-1);
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    applyLang(window.getLang());

    // Keyboard activation for clickable project cards
    document.querySelectorAll(".proj-card[role='button']").forEach((card) => {
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          card.click();
        }
      });
    });

    // Sticky header elevation + subtle top scroll progress bar
    const header = document.querySelector(".site-header");
    let prog = document.querySelector(".scroll-progress");
    if (!prog) {
      prog = document.createElement("div");
      prog.className = "scroll-progress";
      prog.setAttribute("aria-hidden", "true");
      document.body.appendChild(prog);
    }
    const onScroll = () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 8);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      prog.style.transform = `scaleX(${pct})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Smooth staggered scroll reveal (elements near viewport appear immediately)
    const targets = document.querySelectorAll(
      "main .card, main .exp-card, main .proj-card, main .hero-panel, main .pillar-card, main .company-banner, main .cta-band, main .other-strip"
    );
    const vh = window.innerHeight || 800;

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.02, rootMargin: "0px 0px 40px 0px" }
      );

      targets.forEach((el, i) => {
        if (el.closest(".modal-dialog")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.95) {
          el.classList.add("in");
        } else {
          el.classList.add("reveal");
          el.style.transitionDelay = `${Math.min((i % 3) * 45, 120)}ms`;
          io.observe(el);
        }
      });
    }

    // Handle URL params: ?cat=pm|qa|other & ?open=pm|qa|auto|lkpbest|pdam
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("cat");
    if (catParam && document.querySelector(".filter-row")) {
      window.filterProjects(catParam);
    }
    const openId = params.get("open");
    if (openId && document.getElementById("proj-modal")) {
      window.openModal(openId);
    }
  });
})();
