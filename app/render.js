// USCG Intranet Render Helpers
(function () {
  // ---------- Profile / Targeting ----------
  function uscgGetProfile() {
    const seeded = window.USCG_DB?.profile?.current || { persona: "all", area: "all", station: "all" };
    try {
      return JSON.parse(localStorage.getItem("uscg_profile")) || seeded;
    } catch {
      return seeded;
    }
  }

  function uscgSetProfile(next) {
    localStorage.setItem("uscg_profile", JSON.stringify(next));
    if (window.USCG_DB?.profile) window.USCG_DB.profile.current = next;
  }

    function uscgVisible(item) {
    const p = uscgGetProfile();
    const a = item.audience || {};

    const personas = a.personasInclude || ["enlisted", "officer", "civilian"];
    const areas = a.areasInclude || [];
    const stations = a.stationsInclude || [];

    const personaOk = (p.persona === "all") || personas.includes(p.persona);
    const areaOk = (p.area === "all") || (areas.length === 0 || areas.includes(p.area));
    const stationOk = (p.station === "all") || (stations.length === 0 || stations.includes(p.station));

    return personaOk && areaOk && stationOk;
    }


  function norm(s) { return String(s || "").trim().toLowerCase(); }

  function placeholderSvg() {
    return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="320" height="140"%3E%3Crect width="100%25" height="100%25" fill="%23e5e8ee"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23777" font-size="22"%3ENo%20Image%3C/text%3E%3C/svg%3E';
  }

  function items() {
    return (window.USCG_DB?.content?.items || []);
  }

  function currentVisibleByType(type) {
    return items()
      .filter(x => x.type === type && (x.status || "current") === "current")
      .filter(uscgVisible);
  }

  // Responsive hero card count (1/2/3)
  function getHeroMaxCards() {
    const w = window.innerWidth || 1200;
    if (w < 700) return 1;
    if (w < 1100) return 2;
    return 3;
  }

  // ---------- Tabs ----------
  window.uscgRenderNewsTabs = function (selected) {
    const tabs = [
      { id: "all", label: "All News" },
      { id: "Operations", label: "Operations" },
      { id: "Personnel", label: "Personnel" },
      { id: "Training", label: "Training" },
      { id: "Policy", label: "Policy" },
      { id: "Finance", label: "Finance" }
    ];
    return tabs
      .map(tab =>
        `<button class="uscg-tab${selected === tab.id ? " active" : ""}" aria-selected="${selected === tab.id}" tabindex="0">${tab.label}</button>`
      )
      .join("");
  };

  // ---------- Top Resources Row (Home) ----------
  window.uscgRenderTopResourcesRow = function () {
    const el = document.getElementById("uscg-top-resources-row");
    if (!el) return;

    const res = currentVisibleByType("resource").slice(0, 6);

    el.innerHTML = `
      <section class="uscg-card" style="padding: 24px 18px; margin-bottom: 1.5rem;">
        <h2 style="text-align:center;margin:0 0 1.2rem 0;">Top Resources</h2>
        <div style="display:flex;flex-wrap:wrap;gap:1.2rem;justify-content:center;">
          ${res.map(item => `
            <a class="uscg-resource-tile"
               href="content.html?id=${encodeURIComponent(item.canonicalId)}"
               style="text-decoration:none;min-width:180px;max-width:220px;flex:1 1 180px;">
              ${item.title}
            </a>
          `).join("")}
        </div>
      </section>
    `;
  };

    function typeIcon(kind) {
    const k = String(kind || "").toLowerCase();
    if (k === "news") return "📰";
    if (k === "announcement") return "📢";
    if (k === "resource") return "📁";
    return "📄";
  }

  function escapeHtml(s) {
    return String(s ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function getCanonicalIdFromUrl(url) {
    try {
      const u = new URL(url, location.origin);
      return u.searchParams.get("id") || "";
    } catch {
      return "";
    }
  }

  function findCurrentByCanonicalId(canonicalId) {
    if (!canonicalId) return null;
    const all = items();
    return all.find(x =>
      x.canonicalId === canonicalId &&
      (x.status || "current") === "current"
    ) || null;
  }

  function dedupeByCanonicalId(list) {
    const seen = new Set();
    const out = [];
    for (const it of list) {
      const key = it?.canonicalId || it?.id || JSON.stringify(it);
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(it);
    }
    return out;
  }


  // ---------- Hero News Cards (Home) ----------
  window.uscgRenderHeroNewsCards = function (selectedTab) {
    const el = document.getElementById("uscg-hero-news-cards");
    if (!el) return;

    const MAX_CARDS = getHeroMaxCards();

    let news = currentVisibleByType("news");

    // Tab filtering (case-insensitive)
    if (selectedTab && selectedTab !== "all") {
      const tab = norm(selectedTab);
      news = news.filter(item => (item.tags || []).some(t => norm(t) === tab));
    }

    news = dedupeByCanonicalId(news);

    // sort newest first
    news.sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));

    const ph = placeholderSvg();

    let start = 0;
    let end = MAX_CARDS;

    // persist per-tab
    if (!window.__uscgHeroNewsScroll) window.__uscgHeroNewsScroll = {};
    if (window.__uscgHeroNewsScroll[selectedTab] !== undefined) {
      start = window.__uscgHeroNewsScroll[selectedTab];
      end = start + MAX_CARDS;
    }

    if (end > news.length) {
      end = news.length;
      start = Math.max(0, end - MAX_CARDS);
    }

    const visible = news.slice(start, end);

    let leftArrow = "", rightArrow = "";
    if (news.length > MAX_CARDS && start > 0) {
      leftArrow = `<button class="uscg-carousel-arrow" id="uscg-hero-left" aria-label="Previous news">&#8592;</button>`;
    }
    if (news.length > MAX_CARDS && end < news.length) {
      rightArrow = `<button class="uscg-carousel-arrow" id="uscg-hero-right" aria-label="Next news">&#8594;</button>`;
    }

    // always show MAX_CARDS slots
    const cardSlots = Array(MAX_CARDS).fill(null);
    for (let i = 0; i < visible.length; i++) cardSlots[i] = visible[i];

    el.innerHTML = `
      <div class="uscg-hero-carousel">
        <div class="uscg-hero-arrow-slot">
          ${leftArrow || '<span class="uscg-arrow-spacer"></span>'}
        </div>

        <div class="uscg-hero-cards">
          ${cardSlots.map((item) => item ? `
        <div class="uscg-card uscg-hero-card"
            role="button"
            tabindex="0"
            data-open="${encodeURIComponent(item.canonicalId)}"
            aria-label="View news preview: ${String(item.title || "").replace(/"/g, "&quot;")}">
            <img src="${item.thumbnail || ph}" alt=""
                style="width:100%;height:160px;object-fit:cover;"
                onerror="this.onerror=null;this.src='${ph}';" />
            <div class="uscg-card-title" style="font-weight:800;margin-top:10px;">${item.title}</div>
            <div class="uscg-card-date" style="color:#666;margin-top:4px;">${String(item.updatedAt || "").split("T")[0]}</div>
        </div>
        ` : `
        <div class="uscg-hero-card uscg-hero-card-empty"></div>
        `).join("")}
        </div>

        <div class="uscg-hero-arrow-slot">
          ${rightArrow || '<span class="uscg-arrow-spacer"></span>'}
        </div>
      </div>
    `;

    

    // Modal open handlers for hero cards
    el.querySelectorAll("[data-open]").forEach(node => {
    const open = () => {
        const cid = decodeURIComponent(node.getAttribute("data-open") || "");
        const item = items().find(x =>
        x.type === "news" &&
        (x.status || "current") === "current" &&
        x.canonicalId === cid
        );

        if (item) {
            // ✅ Track with REAL title
            window.uscgTrackRecentView?.({
                title: item.title,
                url: `content.html?id=${encodeURIComponent(item.canonicalId)}`,
                kind: item.type || "content",
                canonicalId: item.canonicalId
            });

        if (typeof window.uscgShowNewsModal === "function") {
            window.uscgShowNewsModal(item);
        } else {
            location.href = `content.html?id=${encodeURIComponent(cid)}`;
        }
        } else {
        location.href = `content.html?id=${encodeURIComponent(cid)}`;
        }

    };

    node.addEventListener("click", open);
    node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
        }
    });
    });


    // arrow handlers
    if (news.length > MAX_CARDS) {
      const leftBtn = document.getElementById("uscg-hero-left");
      const rightBtn = document.getElementById("uscg-hero-right");

      if (leftBtn) {
        leftBtn.onclick = () => {
          window.__uscgHeroNewsScroll[selectedTab] = Math.max(0, start - 1);
          window.uscgRenderHeroNewsCards(selectedTab);
        };
      }

      if (rightBtn) {
        rightBtn.onclick = () => {
          window.__uscgHeroNewsScroll[selectedTab] = Math.min(news.length - MAX_CARDS, start + 1);
          window.uscgRenderHeroNewsCards(selectedTab);
        };
      }
    } else {
      window.__uscgHeroNewsScroll[selectedTab] = 0;
    }

    // Re-render on resize so 1/2/3 layout updates live
    // (kept lightweight by using a single handler + debounce)
    if (!window.__uscgHeroResizeBound) {
      window.__uscgHeroResizeBound = true;
      let t = null;
      window.addEventListener("resize", () => {
        clearTimeout(t);
        t = setTimeout(() => {
          // keep current tab, preserve its saved scroll
          window.uscgRenderHeroNewsCards(selectedTab);
        }, 150);
      });
    }
  };

  // ---------- Latest News (Home) ----------
  window.uscgRenderLatestNews = function () {
    const el = document.getElementById("uscg-latest-news");
    if (!el) return;

    const ph = placeholderSvg();

    const news = currentVisibleByType("news")
      .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")))
      .slice(0, 2);

    el.innerHTML = news.length
      ? news.map(item => `
          <a class="uscg-card" href="content.html?id=${encodeURIComponent(item.canonicalId)}" style="display:block;text-decoration:none;color:inherit;">
            <img src="${item.thumbnail || ph}" alt=""
                 style="width:100%;height:140px;object-fit:cover;"
                 onerror="this.onerror=null;this.src='${ph}';"/>
            <b>${item.title}</b><br>
            <span style="color:#888;">${String(item.updatedAt || "").split("T")[0]}</span><br>
            ${item.summary || ""}
          </a>
        `).join("")
      : `<div class="muted">No news visible for this profile.</div>`;
  };

  // ---------- Announcements (Home) ----------
  window.uscgRenderAnnouncements = function () {
    const el = document.getElementById("uscg-announcements");
    if (!el) return;

    const ph = placeholderSvg();

    const anns = currentVisibleByType("announcement")
      .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")))
      .slice(0, 5);

    el.innerHTML = anns.length
      ? anns.map(item => `
          <a class="uscg-card" href="content.html?id=${encodeURIComponent(item.canonicalId)}" style="display:block;text-decoration:none;color:inherit;">
            <img src="${item.thumbnail || ph}" alt=""
                 style="width:100%;height:140px;object-fit:cover;"
                 onerror="this.onerror=null;this.src='${ph}';"/>
            <b>${item.title}</b><br>
            <span style="color:#888;">${String(item.updatedAt || "").split("T")[0]}</span><br>
            ${item.summary || ""}
          </a>
        `).join("")
      : `<div class="muted">No announcements visible for this profile.</div>`;
  };

  // ---------- Resources Grid (Optional section/page) ----------
  window.uscgRenderResourcesGrid = function () {
    const el = document.getElementById("uscg-resources-grid");
    if (!el) return;

    const res = currentVisibleByType("resource")
      .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")))
      .slice(0, 6);

    el.innerHTML = res.length
      ? res.map(item => `
          <a class="uscg-resource-tile"
             href="content.html?id=${encodeURIComponent(item.canonicalId)}"
             style="text-decoration:none;">
            ${item.title}
          </a>
        `).join("")
      : `<div class="muted">No resources visible for this profile.</div>`;
  };

    window.uscgShowNewsModal = function(item) {
    const root = document.getElementById("uscg-modal-root");
    if (!root || !item) return;

    const ph = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="320"%3E%3Crect width="100%25" height="100%25" fill="%23e5e8ee"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23777" font-size="28"%3ENo%20Image%3C/text%3E%3C/svg%3E';

    root.innerHTML = `
        <div class="uscg-modal-backdrop" role="dialog" aria-modal="true" aria-label="Content preview">
        <div class="uscg-modal">
            <div class="uscg-modal-header">
            <div>
                <div class="muted">${item.type || "content"} • ${(item.updatedAt || "").split("T")[0]}</div>
                <h3 style="margin:6px 0 0 0;">${item.title || ""}</h3>
            </div>
            <button class="btn small" id="uscg-modal-close" aria-label="Close">✕</button>
            </div>

            <img class="uscg-modal-hero" src="${item.heroImage || item.thumbnail || ph}"
                alt="" onerror="this.onerror=null;this.src='${ph}';">

            <div class="uscg-modal-body">
            <div class="muted" style="margin-bottom:10px;">${item.summary || ""}</div>
            <div>${item.bodyHtml || ""}</div>
            </div>

            <div class="uscg-modal-footer">
            <a class="btn" href="content.html?id=${encodeURIComponent(item.canonicalId)}">Open full article</a>
            <button class="btn primary" id="uscg-modal-ok">Close</button>
            </div>
        </div>
        </div>
    `;

    const close = () => (root.innerHTML = "");
    document.getElementById("uscg-modal-close")?.addEventListener("click", close);
    document.getElementById("uscg-modal-ok")?.addEventListener("click", close);

    root.querySelector(".uscg-modal-backdrop")?.addEventListener("click", (e) => {
        if (e.target.classList.contains("uscg-modal-backdrop")) close();
    });

    // escape key
    const onKey = (e) => {
        if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey, { once: true });
    };
     
    function uscgLoadRecent() {
    try { return JSON.parse(localStorage.getItem("uscg_recent") || "[]"); }
    catch { return []; }
    }
    function uscgSaveRecent(list) {
    localStorage.setItem("uscg_recent", JSON.stringify(list));
    }

    function uscgKindIcon(kind) {
    const k = String(kind || "").toLowerCase();
    if (k === "news") return "📰";
    if (k === "announcement") return "📢";
    if (k === "resource") return "📁";
    return "📄";
    }

    
    // Store canonicalId when possible so we can dedupe across "tabs"/views reliably
    window.uscgTrackRecentView = function ({ title, url, kind }) {
        if (!url) return;

        // If this is a content link, auto-resolve real title/type from DB
        let resolvedTitle = title || url;
        let resolvedKind = kind || "page";

        const cid = getCanonicalIdFromUrl(url);
        if (cid) {
        const item = findCurrentByCanonicalId(cid);
        if (item) {
            resolvedTitle = item.title || resolvedTitle;
            resolvedKind = item.type || resolvedKind;
        }
        }

        const list = uscgLoadRecent().filter(x => x.url !== url);
        list.unshift({
        title: resolvedTitle,
        url,
        kind: resolvedKind,
        viewedAt: new Date().toISOString()
        });
        uscgSaveRecent(list.slice(0, 8));
    };


    window.uscgClearRecent = function () {
      localStorage.removeItem("uscg_recent");
    };

      window.uscgRenderContentDetail = function () {
    const host = document.getElementById("uscg-content-detail");
    if (!host) return;

    const ph = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="320"%3E%3Crect width="100%25" height="100%25" fill="%23e5e8ee"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23777" font-size="28"%3ENo%20Image%3C/text%3E%3C/svg%3E';

    let canonicalId = "";
    try {
      canonicalId = new URLSearchParams(location.search).get("id") || "";
    } catch {}

    const item = findCurrentByCanonicalId(canonicalId);

    if (!canonicalId || !item) {
      host.innerHTML = `
        <div class="uscg-card">
          <h2 style="margin:0 0 8px 0;">Not Found</h2>
          <div class="muted">No current content found for: <b>${escapeHtml(canonicalId || "(missing id)")}</b></div>
        </div>
      `;
      return;
    }

    // Track with real title (in case content.js didn’t)
    try {
      window.uscgTrackRecentView?.({
        title: item.title,
        url: `${location.pathname.split("/").pop()}?id=${encodeURIComponent(canonicalId)}`,
        kind: item.type || "content"
      });
    } catch {}

    host.innerHTML = `
      <section class="uscg-card">
        <div class="muted">${typeIcon(item.type)} ${escapeHtml(item.type || "content")} • ${(item.updatedAt || "").split("T")[0]}</div>
        <h2 style="margin:10px 0 10px 0;">${escapeHtml(item.title || "")}</h2>
        <div class="muted" style="margin-bottom:14px;">${escapeHtml(item.summary || "")}</div>

        <img src="${item.heroImage || item.thumbnail || ph}"
             alt=""
             style="width:100%;max-height:360px;object-fit:cover;border-radius:12px;"
             onerror="this.onerror=null;this.src='${ph}';" />

        <div style="margin-top:16px;">
          ${item.bodyHtml || "<div class='muted'>No bodyHtml provided.</div>"}
        </div>
      </section>
    `;
  };


    // ---------- Header Scroll Behavior ----------

      window.uscgClearRecentHistory = function () {
    localStorage.removeItem("uscg_recent");
    window.uscgRenderRightRail?.();
  };

  window.uscgRenderRightRail = function () {
    const host = document.getElementById("uscg-right-rail");
    if (!host) return;

    const recent = uscgLoadRecent();

    host.innerHTML = `
      <div class="uscg-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h3 style="margin:0 0 6px 0;">Recently Viewed</h3>
            <div class="muted">Quick backtrack</div>
          </div>
          <button class="btn small" id="uscg-clear-history" type="button">Clear</button>
        </div>

        <div style="margin-top:12px;">
          ${recent.length ? `
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${recent.map(x => `
                <a href="${x.url}" style="text-decoration:none;color:inherit;">
                  <div style="border:1px solid var(--border-2);border-radius:10px;padding:10px;">
                    <div style="font-weight:800;">
                      ${typeIcon(x.kind)} ${escapeHtml(x.title || "")}
                    </div>
                    <div class="muted">${escapeHtml(x.kind || "page")} • ${(x.viewedAt || "").split("T")[0]}</div>
                  </div>
                </a>
              `).join("")}
            </div>
          ` : `<div class="muted">Nothing yet. Click around.</div>`}
        </div>
      </div>

      <div class="uscg-card">
        <h3 style="margin:0 0 8px 0;">Subscriptions</h3>
        <div class="muted">Demo</div>
        <ul style="margin:10px 0 0 18px;">
          <li>Operations (2 new)</li>
          <li>Policy Updates (1 new)</li>
          <li>Sector Boston (3 new)</li>
        </ul>
      </div>
    `;

    document.getElementById("uscg-clear-history")?.addEventListener("click", () => {
      window.uscgClearRecentHistory();
    });
  };



window.uscgRenderLeftRail = function() {
  const host = document.getElementById("uscg-left-rail");
  if (!host) return;

  host.innerHTML = `
    <div class="uscg-card">
      <h3 style="margin:0 0 8px 0;">My Assignment</h3>
      <div id="uscg-left-profile"></div>
    </div>

    <div class="uscg-card">
      <h3 style="margin:0 0 8px 0;">Quick Links</h3>
      <div style="display:grid;gap:10px;">
        <a href="index.html" class="btn">Home</a>
        <a href="admin-content.html" class="btn">Direct Acces</a>
        <a href="admin-alarms.html" class="btn">Navigator</a>
        <a href="#" class="btn">WFSC</a>
        <a href="http://mycg.uscg.mil" class="btn">MyCG</a>
        
      </div>
    </div>
  `;

  // Reuse your existing profile widget renderer inside the left rail:
  const tmp = document.getElementById("uscg-profile-widget");
  const left = document.getElementById("uscg-left-profile");

  // If the main-page profile widget exists, you can choose to hide it later,
  // but simplest: just render a second copy by calling your existing function:
  if (typeof window.uscgRenderProfileWidget === "function") {
    // temporarily point it to left slot by swapping ids (cheap + works offline)
    left.innerHTML = `<div id="uscg-profile-widget"></div>`;
    window.uscgRenderProfileWidget();
  }
};



  // ---------- Profile Widget (Home) ----------
  window.uscgRenderProfileWidget = function () {
    const el = document.getElementById("uscg-profile-widget");
    if (!el) return;

    const p = uscgGetProfile();
    const personas = window.USCG_DB?.profile?.personas || ["enlisted", "officer", "civilian"];
    const areas = window.USCG_DB?.profile?.areas || ["LANTAREA", "PACAREA", "D9", "HQ"];
    const stations = window.USCG_DB?.profile?.stations || ["Sector Boston", "Sector Miami", "Base Alameda", "Training Center Yorktown"];

    el.innerHTML = `
      <div class="uscg-profile-widget">
        <div class="muted" style="margin-bottom:10px;">Demo targeting controls</div>

        <div class="formGrid">
          <label>Persona
            <select id="uscg_prof_persona">
                <option value="all" ${p.persona === "all" ? "selected" : ""}>All</option>
                ${personas.map(x => `<option value="${x}" ${x === p.persona ? "selected" : ""}>${x}</option>`).join("")}
            </select>
          </label>

          <label>Area
            <select id="uscg_prof_area">
                <option value="all" ${p.area === "all" ? "selected" : ""}>All</option>
                ${areas.map(x => `<option value="${x}" ${x === p.area ? "selected" : ""}>${x}</option>`).join("")}
            </select>
          </label>

          <label>Station
            <select id="uscg_prof_station">
                <option value="all" ${p.station === "all" ? "selected" : ""}>All</option>
                ${stations.map(x => `<option value="${x}" ${x === p.station ? "selected" : ""}>${x}</option>`).join("")}
            </select>
          </label>

          <button class="btn primary" type="button" id="uscg_prof_apply">Apply</button>
        </div>

        <div class="muted" style="margin-top:10px;">
          Current: <b>${p.persona}</b> • <b>${p.area}</b> • <b>${p.station}</b>
        </div>
      </div>
    `;

    document.getElementById("uscg_prof_apply").onclick = () => {
      const next = {
        persona: document.getElementById("uscg_prof_persona").value,
        area: document.getElementById("uscg_prof_area").value,
        station: document.getElementById("uscg_prof_station").value
      };
      uscgSetProfile(next);
      location.reload();
    };
  };

})();
