// USCG Intranet Core App Logic
window.USCG_DB = window.USCG_DB || {};

(function () {
  // ---------- Sticky Top Frame (Alarm + Header) ----------
  function uscgEnsureTopFrame() {
    const body = document.body;
    if (!body) return;

    let frame = document.getElementById("uscg-top-frame");
    if (!frame) {
      frame = document.createElement("div");
      frame.id = "uscg-top-frame";
      frame.className = "uscg-top-frame";
      body.insertBefore(frame, body.firstChild);
    }

    const banner = document.getElementById("uscg-alarm-banner");
    const header = document.getElementById("uscg-header");

    // Move banner + header into frame (only if not already)
    if (banner && banner.parentElement !== frame) frame.appendChild(banner);
    if (header && header.parentElement !== frame) frame.appendChild(header);
  }

  let __uscgScrollTicking = false;
  function uscgWireStickyHeader() {
    const frame = document.getElementById("uscg-top-frame");
    if (!frame) return;

    const onScroll = () => {
      if (__uscgScrollTicking) return;
      __uscgScrollTicking = true;

      requestAnimationFrame(() => {
        const y = window.scrollY || document.documentElement.scrollTop || 0;

        // shadow when any scroll
        frame.classList.toggle("is-scrolled", y > 2);

        // compact after a bit
        frame.classList.toggle("is-compact", y > 80);

        __uscgScrollTicking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // set initial state
  }

  // ---------- Header/Footer Injection ----------
  window.uscgRenderHeaderFooter = function () {
    // Header
    const header = document.getElementById("uscg-header");
    if (header) {
      header.innerHTML = `
        <div class="uscg-header-inner">
          <svg class="uscg-logo" viewBox="0 0 48 48" aria-label="USCG Logo" focusable="false">
            <circle cx="24" cy="24" r="24" fill="#19305a"></circle>
            <text x="50%" y="55%" text-anchor="middle" fill="#ffd700" font-size="18" font-family="Arial" dy=".3em">⚓</text>
          </svg>

          <div class="uscg-brand">
            <div class="uscg-title">USCG INTRANET</div>
          </div>

          <div class="uscg-header-center-wrap">
            <nav class="uscg-nav" aria-label="Primary navigation">
              ${(window.USCG_DB.site?.nav || [])
                .map(link => `<a href="${link.href}">${link.label}</a>`)
                .join("")}
            </nav>
          </div>
          <form id="uscg-search-form" class="uscg-search" role="search" aria-label="Site search">
            <input id="uscg-search-input" type="search" placeholder="Search..." aria-label="Search" />
          </form>
        </div>
      `;

      // Search form handler
      const form = document.getElementById("uscg-search-form");
      if (form) {
        form.onsubmit = function (e) {
          e.preventDefault();
          const q = (document.getElementById("uscg-search-input")?.value || "").trim();
          if (q) window.location.href = `news.html?q=${encodeURIComponent(q)}`;
        };
      }
    }

    // Footer
    const footer = document.getElementById("uscg-footer");
    if (footer) {
      footer.innerHTML = `
        <div>${window.USCG_DB.site?.footer?.line1 || ""}</div>
        <div style="margin-top:0.5em;font-style:italic;">${window.USCG_DB.site?.footer?.line2 || ""}</div>
      `;
    }

    // Ensure banner+header are wrapped and sticky behavior is wired
    uscgEnsureTopFrame();
    uscgWireStickyHeader();
  };

  // ---------- Alarm Banner ----------
  window.uscgRenderAlarmBanner = function () {
    const bannerDiv = document.getElementById("uscg-alarm-banner");
    if (!bannerDiv) return;

    // For now: show the first current alarm in DB (targeting later)
    const alarms = (window.USCG_DB.content?.items || []).filter(
      x => x.type === "alarm" && (x.status || "current") === "current"
    );

    if (!alarms.length) {
      bannerDiv.innerHTML = "";
      return;
    }

    const alarm = alarms[0];

    bannerDiv.innerHTML = `
      <div class="uscg-banner ${alarm.severity}" role="status">
        ${alarm.title} <span style="font-weight:normal;">${alarm.summary || ""}</span>
        <button class="btn small" type="button" id="uscg-alarm-dismiss" style="margin-left:2em;" aria-label="Dismiss">
          Dismiss
        </button>
      </div>
    `;

    // Dismiss handler (no inline onclick)
    const dismiss = document.getElementById("uscg-alarm-dismiss");
    if (dismiss) {
      dismiss.onclick = () => {
        bannerDiv.innerHTML = "";
      };
    }

    // Ensure banner is inside the sticky frame too
    uscgEnsureTopFrame();
  };
})();
