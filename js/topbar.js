class CorpusTopbar extends HTMLElement {
  connectedCallback() {
    if (this._mounted) return;
    this._mounted = true;

    const rawBase = this.getAttribute("base") || "https://corpuschile.cl";
    const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

    this.innerHTML = `
      <header class="topbar">
        <div class="topbar-left">
          <form class="search-field" id="searchFieldTop" action="${base}buscar/" method="get" role="search">
            <svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>
            </svg>
            <label class="sr-only" for="qTop">Buscar en el corpus documental de Chile</label>
            <input type="search" id="qTop" name="q" placeholder="Buscar en el corpus…" autocomplete="off">
            <button type="button" class="search-clear" id="searchClearTop" title="Limpiar" aria-label="Limpiar">×</button>
          </form>
        </div>
        <div class="topbar-center">
          <a class="brand" href="${base}" aria-label="CorpusChile — inicio">
            <span class="brand-mark" id="brandMark">
              <img src="${base}img/logo.png" alt="CorpusChile" width="30" height="30" onerror="this.style.display='none'">
            </span>
            <span class="brand-name">CorpusChile</span>
          </a>
        </div>
        <div class="topbar-actions">
          <button type="button" class="theme-btn" id="themeBtn" title="Cambiar tema" aria-label="Cambiar tema"></button>
          <button type="button" class="menu-btn" id="menuBtn" aria-label="Abrir menú" aria-expanded="false">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </header>

      <nav class="nav-drawer" id="navMobile" aria-label="Navegación principal">
        <a href="${base}" aria-current="page">Inicio</a>
        <a href="${base}explorar/">Explorar</a>
        <a href="${base}actualidad/">Actualidad</a>
        <a href="${base}Colecciones/">Colecciones</a>
        <a href="${base}ministerios/">Ministerios</a>
        <a href="${base}¿Que_Necesito/">¿Qué necesito?</a>
        <a href="${base}buscar/?ambito=tramites">Trámites</a>
        <a href="${base}guia-didactica/">Guía Didáctica</a>
        <a href="${base}buscar/">Buscar</a>
        <a href="${base}transparencia/">Transparencia</a>
        <a href="${base}acerca/">Acerca de</a>
        <a href="${base}cuenta/">Cuenta</a>
      </nav>
    `;

    // Estado de scroll para resaltar suavemente la barra al bajar
    this._onScroll = () => {
      this.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", this._onScroll, { passive: true });
    this._onScroll();

    // Dispara la animación de entrada en el siguiente frame
    requestAnimationFrame(() => {
      this.classList.add("is-ready");
    });

    this.dispatchEvent(new CustomEvent("corpus-topbar-ready", { bubbles: true }));
  }

  disconnectedCallback() {
    if (this._onScroll) {
      window.removeEventListener("scroll", this._onScroll);
    }
  }
}

customElements.define("corpus-topbar", CorpusTopbar);
