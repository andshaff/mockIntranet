// USCG Intranet News Modal
(function(){
  // Create modal root if not present
  if (!document.getElementById('uscg-news-modal-root')) {
    const modalRoot = document.createElement('div');
    modalRoot.id = 'uscg-news-modal-root';
    document.body.appendChild(modalRoot);
  }

  window.uscgShowNewsModal = function(newsItem) {
    const modalRoot = document.getElementById('uscg-news-modal-root');
    if (!modalRoot) return;
    // Modal HTML
      // Prefer bodyHtml for article, fallback to summary
      const articleHtml = newsItem.bodyHtml || `<p>${newsItem.summary||''}</p>`;
      const author = newsItem.author || '';
      const date = newsItem.updatedAt ? newsItem.updatedAt.split('T')[0] : '';
      modalRoot.innerHTML = `
        <div class="uscg-modal-overlay" tabindex="-1"></div>
        <div class="uscg-modal-card" role="dialog" aria-modal="true">
          <button class="uscg-modal-close" aria-label="Close">&times;</button>
          <img src="${newsItem.thumbnail}" alt="" onerror="this.onerror=null;this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'320\' height=\'140\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23e5e8ee\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' fill=\'%23777\' font-size=\'22\'%3ENo%20Image%3C/text%3E%3C/svg%3E';" style="width:100%;max-height:220px;object-fit:cover;border-radius:12px;" />
          <h2 style="margin:1rem 0 0.5rem 0;">${newsItem.title}</h2>
          <div style="color:#888;font-size:1em;margin-bottom:0.5em;">${date}${author ? ' &mdash; ' + author : ''}</div>
          <div style="font-size:1.1em;line-height:1.6;white-space:normal;">${articleHtml}</div>
        </div>
      `;
    modalRoot.style.display = 'block';
    // Close logic
    modalRoot.querySelector('.uscg-modal-close').onclick = closeModal;
    modalRoot.querySelector('.uscg-modal-overlay').onclick = closeModal;
    function closeModal() {
      modalRoot.innerHTML = '';
      modalRoot.style.display = 'none';
    }
    // ESC key closes
    document.addEventListener('keydown', function escHandler(e){
      if (e.key === 'Escape') { closeModal(); document.removeEventListener('keydown', escHandler); }
    });
  };
})();

/* Minimal modal CSS (inject if not present) */
(function(){
  if (!document.getElementById('uscg-modal-css')) {
    const style = document.createElement('style');
    style.id = 'uscg-modal-css';
    style.innerHTML = `
      .uscg-modal-overlay {
        position: fixed; left: 0; top: 0; width: 100vw; height: 100vh;
        background: rgba(17,34,68,0.32); z-index: 1001;
      }
      .uscg-modal-card {
        position: fixed; left: 50%; top: 50%; transform: translate(-50%,-50%);
        background: #fff; border-radius: 16px; box-shadow: 0 8px 32px rgba(17,34,68,0.18);
        max-width: 540px; width: 92vw; max-height: 90vh; overflow-y: auto;
        z-index: 1002; padding: 2.2rem 2rem 2rem 2rem;
        display: flex; flex-direction: column; align-items: stretch;
      }
      .uscg-modal-close {
        position: absolute; right: 1.2rem; top: 1.2rem; background: none; border: none; font-size: 2.2em; color: #888; cursor: pointer; z-index: 1003;
      }
    `;
    document.head.appendChild(style);
  }
})();
