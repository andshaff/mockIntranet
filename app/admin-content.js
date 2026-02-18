// USCG Intranet Admin Content Management (offline, no server)
(function () {
  const state = {
    sortKey: "updatedAt",
    sortDir: "desc", // "asc" | "desc"
    picStatus: new Map() // id -> "ok" | "missing"
  };

  document.addEventListener("DOMContentLoaded", () => {
    if (typeof window.uscgRenderHeaderFooter === "function") window.uscgRenderHeaderFooter();
    if (typeof window.uscgRenderAlarmBanner === "function") window.uscgRenderAlarmBanner();
    renderAdminContent();
  });

  function dbItems() {
    return (window.USCG_DB && window.USCG_DB.content && Array.isArray(window.USCG_DB.content.items))
      ? window.USCG_DB.content.items
      : [];
  }

  function renderAdminContent() {
    const main = document.getElementById("uscg-main");
    if (!main) return;

    main.innerHTML = `
      <div class="container">
        <h2>Admin Content Management</h2>

        <section class="card">
          <h3>Existing Content</h3>
          <div class="muted">News, Announcements, Resources (alarms managed separately)</div>
          <div id="contentTable"></div>
        </section>

        <section class="card">
          <h3>Create / Publish</h3>
          <form id="createForm" class="formGrid">
            <label>Type
              <select name="type">
                <option value="news">News</option>
                <option value="announcement">Announcement</option>
                <option value="resource">Resource</option>
              </select>
            </label>

            <label>Canonical ID
              <input name="canonicalId" placeholder="leave-liberty-guide" required />
            </label>

            <label>Title
              <input name="title" placeholder="Title" required />
            </label>

            <label>Summary
              <input name="summary" placeholder="Short summary" required />
            </label>

            <label>Tags (comma separated)
              <input name="tags" placeholder="ops, policy" />
            </label>

            <label>Thumbnail path
              <input name="thumbnail" placeholder="assets/thumbs/example.jpg" />
            </label>

            <label>Hero image path (optional)
              <input name="heroImage" placeholder="assets/hero/example-wide.jpg" />
            </label>

            <fieldset class="fieldset">
              <legend>Audience (Include)</legend>

              <label>Personas
                <select name="personasInclude" multiple>
                  <option value="enlisted">enlisted</option>
                  <option value="officer">officer</option>
                  <option value="civilian">civilian</option>
                </select>
              </label>

              <label>Areas
                <select name="areasInclude" multiple>
                  ${(window.USCG_DB?.profile?.areas ?? ["LANTAREA","PACAREA","D9","HQ"])
                    .map(a => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join("")}
                </select>
              </label>

              <label>Stations
                <select name="stationsInclude" multiple>
                  ${(window.USCG_DB?.profile?.stations ?? ["Sector Boston","Sector Miami","Base Alameda","Training Center Yorktown"])
                    .map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("")}
                </select>
              </label>
            </fieldset>

            <label>Body HTML
              <textarea name="bodyHtml" rows="8" placeholder="<p>...</p>"></textarea>
            </label>

            <div class="row">
              <button type="submit" class="btn primary">Publish</button>
              <button type="button" id="exportBtn" class="btn">Export content.db.js</button>
            </div>
          </form>
        </section>
      </div>
    `;

    document.getElementById("createForm").addEventListener("submit", onCreate);
    document.getElementById("exportBtn").addEventListener("click", exportDB);

    // initial pic checks + table render
    refreshPicChecks().then(renderTable);
  }

  async function refreshPicChecks() {
    const list = dbItems().filter(x => x.type !== "alarm");
    // Check only thumbnails (your requirement: "found in image folder" => best proxy is image-load success)
    const checks = list.map(x => checkImage(x.thumbnail).then(ok => {
      state.picStatus.set(x.id, ok ? "ok" : "missing");
    }));
    await Promise.all(checks);
  }

  function renderTable() {
    const host = document.getElementById("contentTable");
    if (!host) return;

    let list = dbItems().filter(x => x.type !== "alarm");

    // Sort
    list = sortItems(list, state.sortKey, state.sortDir);

    if (list.length === 0) {
      host.innerHTML = `<div class="muted">No content yet. Publish something below.</div>`;
      return;
    }

    const sortArrow = (key) => {
      if (state.sortKey !== key) return "";
      return state.sortDir === "asc" ? " ▲" : " ▼";
    };

    host.innerHTML = `
      <table class="table">
        <thead>
          <tr>
            <th class="sortable" data-sort="type">Type${sortArrow("type")}</th>
            <th class="sortable" data-sort="title">Title${sortArrow("title")}</th>
            <th class="sortable" data-sort="canonicalId">Canonical${sortArrow("canonicalId")}</th>
            <th class="sortable" data-sort="pic">Pic${sortArrow("pic")}</th>
            <th class="sortable" data-sort="status">Status${sortArrow("status")}</th>
            <th class="sortable" data-sort="updatedAt">Updated${sortArrow("updatedAt")}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${list.map(rowHtml).join("")}
        </tbody>
      </table>
    `;

    // sortable headers
    host.querySelectorAll("th.sortable").forEach(th => {
      th.style.cursor = "pointer";
      th.addEventListener("click", async () => {
        const key = th.getAttribute("data-sort");
        if (!key) return;

        if (state.sortKey === key) {
          state.sortDir = (state.sortDir === "asc") ? "desc" : "asc";
        } else {
          state.sortKey = key;
          state.sortDir = "asc";
        }

        // If sorting by pic, ensure checks complete
        if (key === "pic") await refreshPicChecks();

        renderTable();
      });
    });

    // archive buttons
    host.querySelectorAll("[data-archive]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-archive");
        archiveById(id);
      });
    });
  }

  function rowHtml(x) {
    const updated = x.updatedAt ? new Date(x.updatedAt).toLocaleString() : "";
    const pic = state.picStatus.get(x.id);

    const picHtml = pic === "ok"
      ? `<span title="Thumbnail found" style="color:#2e7d32;font-weight:900;">✓</span>`
      : `<span title="Thumbnail missing" style="color:#c8102e;font-weight:900;">✕</span>`;

    return `
      <tr>
        <td>${escapeHtml(x.type || "")}</td>
        <td>${escapeHtml(x.title || "")}</td>
        <td>${escapeHtml(x.canonicalId || "")}</td>
        <td style="text-align:center;">${picHtml}</td>
        <td>${escapeHtml(x.status || "")}</td>
        <td>${escapeHtml(updated)}</td>
        <td>
          <button class="btn small" data-archive="${escapeHtml(x.id)}">Archive</button>
        </td>
      </tr>
    `;
  }

  function sortItems(list, key, dir) {
    const m = dir === "asc" ? 1 : -1;

    const get = (x) => {
      if (key === "pic") {
        return state.picStatus.get(x.id) === "ok" ? 1 : 0;
      }
      return x[key];
    };

    return list.slice().sort((a, b) => {
      const av = get(a);
      const bv = get(b);

      // dates
      if (key === "updatedAt") {
        return m * String(bv || "").localeCompare(String(av || "")); // newest-first when desc
      }

      // numbers
      if (typeof av === "number" && typeof bv === "number") {
        return m * (av - bv);
      }

      // booleans
      if (typeof av === "boolean" && typeof bv === "boolean") {
        return m * ((av === bv) ? 0 : av ? 1 : -1);
      }

      // strings / fallback
      return m * String(av || "").localeCompare(String(bv || ""), undefined, { sensitivity: "base" });
    });
  }

  function onCreate(e) {
    e.preventDefault();
    const f = e.target;

    const type = f.type.value.trim();
    const canonicalId = f.canonicalId.value.trim();
    const title = f.title.value.trim();
    const summary = f.summary.value.trim();

    const tags = (f.tags.value || "")
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);

    const personasInclude = getSelected(f.personasInclude);
    const areasInclude = getSelected(f.areasInclude);
    const stationsInclude = getSelected(f.stationsInclude);

    const bodyHtml = f.bodyHtml.value?.trim() || `<p>${escapeHtml(summary)}</p>`;

    // version bump
    const existing = dbItems().filter(x => x.canonicalId === canonicalId && x.type === type);
    const maxVersion = existing.reduce((m, x) => Math.max(m, Number(x.version || 0)), 0);
    const version = maxVersion + 1;

    const now = new Date().toISOString();

    const item = {
      id: `${canonicalId}-v${version}-${Date.now()}`,
      canonicalId,
      type,
      status: "current",
      version,
      title,
      summary,
      bodyHtml,
      tags,
      updatedAt: now,
      thumbnail: f.thumbnail.value.trim() || "",
      heroImage: f.heroImage.value.trim() || "",
      audience: {
        personasInclude: personasInclude.length ? personasInclude : ["enlisted", "officer", "civilian"],
        areasInclude,
        stationsInclude
      }
    };

    // archive existing current items for same canonicalId/type
    dbItems().forEach(x => {
      if (x.type === type && x.canonicalId === canonicalId && x.status === "current") {
        x.status = "archived";
      }
    });

    dbItems().push(item);

    // reset some fields
    f.title.value = "";
    f.summary.value = "";
    f.bodyHtml.value = "";
    f.tags.value = "";

    // update pic checks and rerender
    refreshPicChecks().then(renderTable);

    alert("Published in memory. Export content.db.js to save to disk.");
  }

  function archiveById(id) {
    const x = dbItems().find(i => i.id === id);
    if (!x) return;
    x.status = "archived";
    refreshPicChecks().then(renderTable);
  }

  function exportDB() {
    const payload =
      "window.USCG_DB = window.USCG_DB || {};\n" +
      "window.USCG_DB.content = " +
      JSON.stringify(window.USCG_DB.content, null, 2) +
      ";\n";

    const blob = new Blob([payload], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "content.db.js";
    a.click();

    URL.revokeObjectURL(url);
  }

  function getSelected(selectEl) {
    if (!selectEl) return [];
    return Array.from(selectEl.selectedOptions).map(o => o.value);
  }

  function escapeHtml(s) {
    return String(s ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function checkImage(path) {
    // no path => missing
    if (!path || !String(path).trim()) return Promise.resolve(false);

    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = path;
    });
  }
})();
