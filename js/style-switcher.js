/* ==========================================================================
   STYLE & THEME SWITCHER - MODERN CONTROLLER
   Persisted Dark/Light Mode & Dynamic Accent Color Engine
   ========================================================================== */

const ACCENT_PALETTES = {
  indigo: {
    primary: "#6366f1",
    primaryHover: "#4f46e5",
    primaryLight: "rgba(99, 102, 241, 0.15)",
    primaryGlow: "rgba(99, 102, 241, 0.4)",
    primaryGradient: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)",
    borderHighlight: "rgba(99, 102, 241, 0.4)"
  },
  cyan: {
    primary: "#06b6d4",
    primaryHover: "#0891b2",
    primaryLight: "rgba(6, 182, 212, 0.15)",
    primaryGlow: "rgba(6, 182, 212, 0.4)",
    primaryGradient: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%)",
    borderHighlight: "rgba(6, 182, 212, 0.4)"
  },
  emerald: {
    primary: "#10b981",
    primaryHover: "#059669",
    primaryLight: "rgba(16, 185, 129, 0.15)",
    primaryGlow: "rgba(16, 185, 129, 0.4)",
    primaryGradient: "linear-gradient(135deg, #10b981 0%, #06b6d4 50%, #3b82f6 100%)",
    borderHighlight: "rgba(16, 185, 129, 0.4)"
  },
  amber: {
    primary: "#f59e0b",
    primaryHover: "#d97706",
    primaryLight: "rgba(245, 158, 11, 0.15)",
    primaryGlow: "rgba(245, 158, 11, 0.4)",
    primaryGradient: "linear-gradient(135deg, #f59e0b 0%, #ef4444 50%, #ec4899 100%)",
    borderHighlight: "rgba(245, 158, 11, 0.4)"
  },
  rose: {
    primary: "#f43f5e",
    primaryHover: "#e11d48",
    primaryLight: "rgba(244, 63, 94, 0.15)",
    primaryGlow: "rgba(244, 63, 94, 0.4)",
    primaryGradient: "linear-gradient(135deg, #f43f5e 0%, #d946ef 50%, #8b5cf6 100%)",
    borderHighlight: "rgba(244, 63, 94, 0.4)"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const widget = document.getElementById("theme-settings-widget");
  const triggerBtn = document.getElementById("settings-trigger-btn");
  const panel = document.getElementById("settings-panel");
  const closeBtn = document.getElementById("settings-close-btn");

  const modeDarkBtn = document.getElementById("mode-dark-btn");
  const modeLightBtn = document.getElementById("mode-light-btn");
  const swatches = document.querySelectorAll(".accent-swatch");

  // Toggle Panel Open/Close
  if (triggerBtn && panel) {
    triggerBtn.addEventListener("click", e => {
      e.stopPropagation();
      const isOpen = panel.classList.contains("open");
      if (isOpen) {
        closePanel();
      } else {
        openPanel();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", e => {
        e.stopPropagation();
        closePanel();
      });
    }

    // Close on outside click
    document.addEventListener("click", e => {
      if (panel.classList.contains("open") && !widget.contains(e.target)) {
        closePanel();
      }
    });

    // Close on Escape key
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && panel.classList.contains("open")) {
        closePanel();
      }
    });
  }

  function openPanel() {
    if (!panel || !triggerBtn) return;
    panel.classList.add("open");
    triggerBtn.classList.add("active");
  }

  function closePanel() {
    if (!panel || !triggerBtn) return;
    panel.classList.remove("open");
    triggerBtn.classList.remove("active");
  }

  // Hide floating theme trigger when scrolled down so it doesn't stay visible over content
  const SCROLL_HIDE_THRESHOLD = 60;

  function updateWidgetVisibilityOnScroll() {
    if (!widget) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    if (scrollTop > SCROLL_HIDE_THRESHOLD) {
      widget.classList.add("is-hidden");
      closePanel();
    } else {
      widget.classList.remove("is-hidden");
    }
  }

  window.addEventListener("scroll", updateWidgetVisibilityOnScroll, { passive: true });
  updateWidgetVisibilityOnScroll();

  // --- Dynamic Accent Color Engine ---
  function applyAccent(colorKey) {
    const palette = ACCENT_PALETTES[colorKey] || ACCENT_PALETTES.indigo;
    const root = document.documentElement;

    root.style.setProperty("--primary", palette.primary);
    root.style.setProperty("--primary-hover", palette.primaryHover);
    root.style.setProperty("--primary-light", palette.primaryLight);
    root.style.setProperty("--primary-glow", palette.primaryGlow);
    root.style.setProperty("--primary-gradient", palette.primaryGradient);
    root.style.setProperty("--border-highlight", palette.borderHighlight);

    swatches.forEach(swatch => {
      if (swatch.getAttribute("data-color") === colorKey) {
        swatch.classList.add("active");
      } else {
        swatch.classList.remove("active");
      }
    });

    localStorage.setItem("portfolio_accent", colorKey);
  }

  swatches.forEach(swatch => {
    swatch.addEventListener("click", () => {
      const color = swatch.getAttribute("data-color");
      applyAccent(color);
    });
  });

  // --- Theme Mode Toggle Engine (Dark / Light) ---
  function setTheme(isLight) {
    if (isLight) {
      document.body.classList.add("light-theme");
      if (modeLightBtn) modeLightBtn.classList.add("active");
      if (modeDarkBtn) modeDarkBtn.classList.remove("active");
      localStorage.setItem("portfolio_theme", "light");
    } else {
      document.body.classList.remove("light-theme");
      if (modeDarkBtn) modeDarkBtn.classList.add("active");
      if (modeLightBtn) modeLightBtn.classList.remove("active");
      localStorage.setItem("portfolio_theme", "dark");
    }
  }

  if (modeDarkBtn) {
    modeDarkBtn.addEventListener("click", () => setTheme(false));
  }

  if (modeLightBtn) {
    modeLightBtn.addEventListener("click", () => setTheme(true));
  }

  // --- Load Persisted Preferences on Initialization ---
  const savedTheme = localStorage.getItem("portfolio_theme");
  if (savedTheme === "light") {
    setTheme(true);
  } else {
    setTheme(false);
  }

  const savedAccent = localStorage.getItem("portfolio_accent") || "indigo";
  applyAccent(savedAccent);
});