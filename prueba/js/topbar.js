/* 3/5 — topbar.js: Web Component reutilizable
   Uso en cualquier página:
     <corpus-topbar></corpus-topbar>
     <script src="js/topbar.js"></script>
   Una sola modificación aquí se refleja en todas las páginas que lo incluyan.
*/
class CorpusTopbar extends HTMLElement {
  connectedCallback() {
    if (this._mounted) return;
    this._mounted = true;

    this.innerHTML = `
      <header class="topbar">
        <div class="topbar-left">
          <form class="search-field" id="searchFieldTop" action="buscar/" method="get" role="search">
            <span class="search-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
            </span>
            <label class="sr-only" for="qTop">Buscar en el corpus documental de Chile</label>
            <input type="search" id="qTop" name="q" placeholder="Buscar en el corpus documental de Chile…" autocomplete="off">
            <button type="button" class="search-clear" id="searchClearTop" title="Limpiar" aria-label="Limpiar">×</button>
          </form>
        </div>
        <div class="topbar-center">
          <a class="brand" href="./" aria-label="CorpusChile — inicio">
            <span class="brand-mark" id="brandMark">
              <img src="img/logo.png" alt="CorpusChile" width="34" height="34" onerror="this.style.display='none'">
            </span>
            <span class="brand-name">CorpusChile</span>
          </a>
        </div>
        <div class="topbar-actions">
          <button type="button" class="theme-btn" id="themeBtn" title="Cambiar tema" aria-label="Cambiar tema">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
          </button>
          <button type="button" class="menu-btn" id="menuBtn" aria-label="Abrir menú" aria-expanded="false">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </header>
    `;

    // Aviso para otros scripts: el topbar ya está en el DOM
    this.dispatchEvent(new CustomEvent("corpus-topbar-ready", { bubbles: true }));
  }
}

customElements.define("corpus-topbar", CorpusTopbar);
