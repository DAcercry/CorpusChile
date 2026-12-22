/* 5/5 — complements.js: reloj + admin del banner + atajo @ + ↑
   No se muestra en la UI normal.
   Activar: escribir @ y luego pulsar flecha arriba.
*/
(function () {
  const PASS = "pichos";
  const STORAGE_KEY = "cc-banner-panels";

  const DEFAULTS = [
    {
      tag: "Contenido editorial",
      tagType: "editorial",
      title: "Cómo leer una edición del Diario Oficial",
      meta: "12 mar 2026 · Administración pública",
      text: "Guía práctica para identificar tipos de actos, fechas de vigencia y la diferencia entre el texto publicado y el texto consolidado en la práctica administrativa cotidiana.",
      href: "actualidad/",
    },
    {
      tag: "Fuente externa",
      tagType: "external",
      title: "Actualización de normas en Ley Chile",
      meta: "10 mar 2026 · Legislación",
      text: "La Biblioteca del Congreso Nacional mantiene actualizado el repositorio de normas vigentes y derogadas. Acceso directo a la fuente oficial.",
      href: "https://www.bcn.cl/leychile",
    },
    {
      tag: "Contenido editorial",
      tagType: "editorial",
      title: "Trazabilidad: original, OCR y metadatos",
      meta: "5 mar 2026 · Transparencia",
      text: "Cada resultado en CorpusChile distingue el documento oficial, el texto extraído automáticamente y los metadatos añadidos por la plataforma.",
      href: "transparencia/",
    },
  ];

  function loadPanels() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULTS.map((p) => ({ ...p }));
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length !== 3) return DEFAULTS.map((p) => ({ ...p }));
      return parsed;
    } catch {
      return DEFAULTS.map((p) => ({ ...p }));
    }
  }

  function savePanels(panels) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(panels));
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isExternal(href) {
    return /^https?:\/\//i.test(href);
  }

  // —— Render del banner público (sin botón admin) ——
  function renderBanner() {
    const grid = document.getElementById("contentBannerGrid");
    if (!grid) return;
    const panels = loadPanels();
    grid.innerHTML = panels
      .map((p) => {
        const ext = isExternal(p.href);
        const tagClass = p.tagType === "external" ? "tag-external" : "tag-editorial";
        return `
        <a class="banner-panel" href="${escapeHtml(p.href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>
          <div class="banner-panel-inner">
            <span class="tag ${tagClass}">${escapeHtml(p.tag)}</span>
            <h3>${escapeHtml(p.title)}</h3>
            <div class="meta">${escapeHtml(p.meta)}</div>
            <div class="fade-text">${escapeHtml(p.text)}</div>
          </div>
        </a>`;
      })
      .join("");
  }

  // —— Panel flotante de complementos ——
  function ensurePanel() {
    let panel = document.getElementById("complementsPanel");
    if (panel) return panel;

    panel = document.createElement("div");
    panel.id = "complementsPanel";
    panel.className = "complements-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Complementos");
    panel.innerHTML = `
      <button type="button" class="complements-close" id="complementsClose" aria-label="Cerrar">×</button>
      <h3>Complementos</h3>
      <p class="complements-hint">Atajo: @ y luego ↑ · Solo en este navegador</p>
      <div class="complements-clock" id="complementsClock">—</div>
      <div class="complements-section">
        <label for="complementsPass">Admin del banner (clave)</label>
        <input type="password" id="complementsPass" placeholder="Clave" autocomplete="off">
        <button type="button" id="complementsUnlock">Desbloquear</button>
        <p class="complements-error" id="complementsError">Clave incorrecta</p>
        <div class="complements-admin-fields" id="complementsAdminFields" hidden></div>
        <button type="button" id="complementsSave" hidden>Guardar paneles</button>
      </div>
    `;
    document.body.appendChild(panel);

    document.getElementById("complementsClose").addEventListener("click", () => {
      panel.classList.remove("open");
    });

    let unlocked = false;
    const passInput = document.getElementById("complementsPass");
    const errorEl = document.getElementById("complementsError");
    const fieldsEl = document.getElementById("complementsAdminFields");
    const saveBtn = document.getElementById("complementsSave");

    function buildForm() {
      const panels = loadPanels();
      fieldsEl.innerHTML = panels
        .map(
          (p, i) => `
        <label>Panel ${i + 1} — título</label>
        <input type="text" data-i="${i}" data-k="title" value="${escapeHtml(p.title)}">
        <label>Panel ${i + 1} — enlace</label>
        <input type="url" data-i="${i}" data-k="href" value="${escapeHtml(p.href)}" placeholder="https://… o ruta local">
      `
        )
        .join("");
      fieldsEl.hidden = false;
      saveBtn.hidden = false;
    }

    document.getElementById("complementsUnlock").addEventListener("click", () => {
      if (passInput.value === PASS) {
        unlocked = true;
        errorEl.classList.remove("show");
        buildForm();
      } else {
        unlocked = false;
        errorEl.classList.add("show");
      }
    });

    passInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") document.getElementById("complementsUnlock").click();
    });

    saveBtn.addEventListener("click", () => {
      if (!unlocked) return;
      const panels = loadPanels();
      fieldsEl.querySelectorAll("input").forEach((input) => {
        const i = Number(input.getAttribute("data-i"));
        const k = input.getAttribute("data-k");
        if (!Number.isNaN(i) && k && panels[i]) {
          panels[i][k] = input.value.trim() || panels[i][k];
        }
      });
      savePanels(panels);
      renderBanner();
      panel.classList.remove("open");
    });

    return panel;
  }

  function updateClock() {
    const el = document.getElementById("complementsClock");
    if (!el) return;
    const now = new Date();
    el.textContent =
      now.toLocaleTimeString("es-CL", {
        timeZone: "America/Santiago",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }) + " · Santiago";
  }

 // Atajo: ↑, →, ↓, ←
  const seq = ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft"];
  let seqStep = 0;
  let awaitTimer = null;

  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea, select, [contenteditable]")) return;

    if (e.key === seq[seqStep]) {
      seqStep++;
      clearTimeout(awaitTimer);
      if (seqStep < seq.length) {
        awaitTimer = setTimeout(() => {
          seqStep = 0;
        }, 1500);
        return;
      }
      e.preventDefault();
      seqStep = 0;
      const panel = ensurePanel();
      panel.classList.toggle("open");
      if (panel.classList.contains("open")) {
        updateClock();
        const pass = document.getElementById("complementsPass");
        if (pass) pass.focus();
      }
      return;
    }

    seqStep = e.key === seq[0] ? 1 : 0;
    clearTimeout(awaitTimer);
    if (seqStep === 1) {
      awaitTimer = setTimeout(() => {
        seqStep = 0;
      }, 1500);
    }
  });

  // Reloj en vivo mientras el panel esté abierto
  setInterval(() => {
    const panel = document.getElementById("complementsPanel");
    if (panel && panel.classList.contains("open")) updateClock();
  }, 1000);

  // Banner al cargar
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderBanner);
  } else {
    renderBanner();
  }
})();
