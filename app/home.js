// USCG Intranet Home Page Logic
(function () {
  document.addEventListener("DOMContentLoaded", () => {
    safeCall("uscgRenderHeaderFooter");
    safeCall("uscgRenderAlarmBanner");
    renderHomePage("all");
  });

  function renderHomePage(selectedTab = "all") {
    const main = document.getElementById("uscg-main");
    if (!main) return;

    // Build the skeleton first (always)
    main.innerHTML = `
    <div class="container">
        <section class="uscg-news-giant-card">
        <div class="uscg-tabs" role="tablist" aria-label="News Categories" id="uscg-news-tabs"></div>
        <div id="uscg-hero-news-cards"></div>
        </section>

        <div id="uscg-top-resources-row" style="margin: 0 0 1.5rem 0;"></div>

        <section class="uscg-grid">
          <div style="flex:2;min-width:320px;">
            <section class="uscg-card" style="padding: 24px 18px;">
              <h2 style="margin-top:0;">Latest News</h2>
              <div id="uscg-latest-news"></div>
            </section>
          </div>
          <div style="flex:1;min-width:260px;">
            <section class="uscg-card" style="padding: 24px 18px;">
              <h2 style="margin-top:0;">Announcements</h2>
              <div id="uscg-announcements"></div>
            </section>
          </div>
        </section>

        <section class="uscg-card" id="uscg-home-debug" style="display:none;"></section>
    </div>

    <!-- Rails (only visible on wide screens) -->
    <aside id="uscg-left-rail" class="uscg-rail uscg-rail-left" aria-label="Left rail"></aside>
    <aside id="uscg-right-rail" class="uscg-rail uscg-rail-right" aria-label="Right rail"></aside>

    <!-- Modal root (outside container so it can't get clipped) -->
    <div id="uscg-modal-root" aria-live="polite"></div>
    `;



    // Render tabs (string-returning or DOM-writing)
    renderTabs(selectedTab);

    // Render sections (DOM-writing)
    safeCall("uscgRenderHeroNewsCards", selectedTab);
    safeCall("uscgRenderTopResourcesRow");
    safeCall("uscgRenderLatestNews");
    safeCall("uscgRenderAnnouncements");
    safeCall("uscgRenderResourcesGrid");
    safeCall("uscgRenderLeftRail");
    safeCall("uscgRenderRightRail");

    wireTabClicks();
  }

  function renderTabs(selectedTab) {
    const tabsHost = document.getElementById("uscg-news-tabs");
    if (!tabsHost) return;

    // Prefer render.js helper if it exists
    if (typeof window.uscgRenderNewsTabs === "function") {
      try {
        tabsHost.innerHTML = window.uscgRenderNewsTabs(selectedTab);
        return;
      } catch (e) {
        debug(`uscgRenderNewsTabs threw: ${e.message}`);
      }
    }

    // Fallback tabs (so UI still works)
    const tabs = ["all", "Operations", "Personnel", "Training", "Policy", "Finance"];
    tabsHost.innerHTML = tabs
      .map(t => `<button class="uscg-tab ${t === selectedTab ? "active" : ""}">${t}</button>`)
      .join("");
  }

  function wireTabClicks() {
    const tabsDiv = document.getElementById("uscg-news-tabs");
    if (!tabsDiv) return;

    const tabButtons = tabsDiv.querySelectorAll(".uscg-tab");
    const tabIds = ["all", "Operations", "Personnel", "Training", "Policy", "Finance"];

    tabButtons.forEach((btn, idx) => {
      btn.addEventListener("click", () => renderHomePage(tabIds[idx]));
    });
  }

  function safeCall(fnName, ...args) {
    if (typeof window[fnName] !== "function") {
      debug(`${fnName} is missing (undefined).`);
      return;
    }
    try {
      window[fnName](...args);
    } catch (e) {
      debug(`${fnName} threw: ${e.message}`);
    }
  }

  function debug(msg) {
    // Log + show on page (hidden unless needed)
    console.warn("[HOME]", msg);
    const box = document.getElementById("uscg-home-debug");
    if (!box) return;
    box.style.display = "block";
    box.innerHTML += `<div class="muted">${escapeHtml(msg)}</div>`;
  }

  function escapeHtml(s) {
    return String(s ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
})();
