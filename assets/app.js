/* ==========================================================================
   LawLens — Shared Header, Footer, Icons & Helpers
   ========================================================================== */

(function () {
  const ICONS = {
    scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>'
  };

  window.LAWLENS_ICONS = ICONS;

  const NAV_LINKS = [
    { href: "index.html", label: "Home", id: "home" },
    { href: "rights.html", label: "Rights", id: "rights" },
    { href: "constitution.html", label: "Constitution", id: "constitution" },
    { href: "legal-aid.html", label: "Legal Aid", id: "legal-aid" },
    { href: "portals.html", label: "Portals", id: "portals" },
    { href: "helplines.html", label: "Helplines", id: "helplines" }
  ];

  function getActivePage() {
    const bodyPage = document.body.dataset.page;
    if (bodyPage) return bodyPage;
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path.replace(".html", "") || "index";
  }

  function renderHeader() {
    const placeholder = document.getElementById("site-header");
    if (!placeholder) return;
    const active = getActivePage();

    const linksHtml = NAV_LINKS.map((item) => {
      const isActive = active === item.id || (item.id === "home" && active === "index");
      return `<a href="${item.href}" class="nav-link${isActive ? " active" : ""}"${isActive ? ' aria-current="page"' : ""}>${item.label}</a>`;
    }).join("");

    const ctaActive = active === "guidance";

    placeholder.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand" aria-label="LawLens Home">
            <span class="brand-mark" aria-hidden="true">${ICONS.scale}</span>
            <span>LawLens</span>
          </a>
          <button type="button" class="menu-toggle" id="menuToggle" aria-expanded="false" aria-controls="primaryNav" aria-label="Toggle navigation menu">
            ${ICONS.menu}
          </button>
          <nav class="site-nav" id="primaryNav" aria-label="Primary">
            ${linksHtml}
            <a href="guidance.html" class="nav-cta${ctaActive ? " active" : ""}"${ctaActive ? ' aria-current="page"' : ""}>
              ${ICONS.compass}
              <span>Get Guidance</span>
            </a>
          </nav>
        </div>
      </header>
    `;

    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("primaryNav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.innerHTML = isOpen ? ICONS.close : ICONS.menu;
      });
    }
  }

  function renderFooter() {
    const placeholder = document.getElementById("site-footer");
    if (!placeholder) return;

    placeholder.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-top">
            <div>
              <a href="index.html" class="footer-brand">
                <span class="brand-mark" aria-hidden="true">${ICONS.scale}</span>
                <span>LawLens</span>
              </a>
              <p class="footer-desc">
                Legal awareness and official government portal guidance. We do not collect or store complaints.
              </p>
            </div>
            <div class="footer-links-row">
              <a href="rights.html">Rights</a>
              <a href="constitution.html">Constitution</a>
              <a href="guidance.html">Guidance</a>
              <a href="portals.html">Official Portals</a>
              <a href="legal-aid.html">Legal Aid</a>
              <a href="helplines.html">Helplines</a>
              <a href="voice.html">Voice</a>
              <a href="faq.html">FAQs</a>
            </div>
          </div>
          <div class="footer-bottom">
            <span>LawLens — Educational Legal Awareness Initiative</span>
            <span>General awareness only — not professional legal advice.</span>
          </div>
        </div>
      </footer>
      <div class="toast" id="lawlensToast" role="status" aria-live="polite"></div>
    `;
  }

  let toastTimer;
  window.showToast = function (message) {
    const toast = document.getElementById("lawlensToast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  };

  window.copyText = function (text, label) {
    const done = () => window.showToast(label || `Copied ${text}`);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  };

  function fallbackCopy(text, cb) {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      cb();
    } finally {
      document.body.removeChild(area);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
  });
})();
