// USCG Intranet Content Detail Logic
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    window.uscgRenderHeaderFooter?.();
    window.uscgRenderAlarmBanner?.();
    renderContentDetail();
  });

  function getCanonicalId() {
    try {
      return new URLSearchParams(location.search).get("id") || "";
    } catch {
      return "";
    }
  }

  function findBestItemByCanonicalId(canonicalId) {
    const all = window.USCG_DB?.content?.items || [];
    const matches = all.filter(x => x.canonicalId === canonicalId);
    if (!matches.length) return null;

    // Prefer current
    const current = matches.find(x => (x.status || "current") === "current");
    if (current) return current;

    // Fallback: newest updatedAt, else highest version
    matches.sort((a, b) => {
      const da = String(a.updatedAt || "");
      const db = String(b.updatedAt || "");
      if (db !== da) return db.localeCompare(da);
      return Number(b.version || 0) - Number(a.version || 0);
    });

    return matches[0] || null;
  }

  function trackRecentlyViewed(item, canonicalId) {
    if (typeof window.uscgTrackRecentView !== "function") return;

    window.uscgTrackRecentView({
      title: item?.title || `Content: ${canonicalId}`,
      url: `content.html?id=${encodeURIComponent(canonicalId)}`,
      kind: item?.type || "content",
      // ok to include even if your current tracker ignores it
      canonicalId
    });
  }

  function renderContentDetail() {
    const main = document.getElementById("uscg-main");
    if (!main) return;

    const canonicalId = getCanonicalId();
    const item = canonicalId ? findBestItemByCanonicalId(canonicalId) : null;

    if (canonicalId) trackRecentlyViewed(item, canonicalId);

    main.innerHTML = `
      <div class="container">
        <div id="uscg-content-detail"></div>
      </div>
    `;

    if (typeof window.uscgRenderContentDetail === "function") {
      window.uscgRenderContentDetail();
    } else {
      document.getElementById("uscg-content-detail").innerHTML =
        `<div class="uscg-card"><b>Missing renderer:</b> uscgRenderContentDetail()</div>`;
    }
  }
})();
