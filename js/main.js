/* 4/5 — main.js: tema + menú móvil + buscador del topbar
   Depende de IDs que crea <corpus-topbar> (#themeBtn, #menuBtn, #qTop, …)
   y de #navMobile en la página.
*/
(function () {
  const root = document.documentElement;

  const ICON_SUN =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
  const ICON_MOON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5z"/></svg>';
  const ICON_MENU =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  const ICON_CLOSE =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  function isDark() {
    return root.getAttribute("data-theme") === "dark";
  }

  function syncThemeIcon(themeBtn) {
    if (themeBtn) themeBtn.innerHTML = isDark() ? ICON_MOON : ICON_SUN;
  }

  function bindTheme(themeBtn) {
    if (!themeBtn || themeBtn.dataset.bound) return;
    themeBtn.dataset.bound = "1";

    const saved = localStorage.getItem("cc-theme");
    if (saved === "dark") root.setAttribute("data-theme", "dark");
    else if (saved === "light") root.setAttribute("data-theme", "light");
    syncThemeIcon(themeBtn);

    themeBtn.addEventListener("click", () => {
      root.setAttribute("data-theme", isDark() ? "light" : "dark");
      localStorage.setItem("cc-theme", isDark() ? "dark" : "light");
      syncThemeIcon(themeBtn);
    });
  }

  function bindMenu(menuBtn) {
    const navMobile = document.getElementById("navMobile");
    if (!menuBtn || !navMobile || menuBtn.dataset.bound) return;
    menuBtn.dataset.bound = "1";

    menuBtn.addEventListener("click", () => {
      const open = navMobile.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.innerHTML = open ? ICON_CLOSE : ICON_MENU;
    });
  }

  function bindSearch() {
    const field = document.getElementById("searchFieldTop");
    const input = document.getElementById("qTop");
    const clear = document.getElementById("searchClearTop");
    if (!field || !input || !clear || field.dataset.bound) return;
    field.dataset.bound = "1";

    input.addEventListener("input", () => {
      field.classList.toggle("has-text", !!input.value);
    });
    clear.addEventListener("click", () => {
      input.value = "";
      field.classList.remove("has-text");
      input.focus();
    });
  }

  function bindAll() {
    bindTheme(document.getElementById("themeBtn"));
    bindMenu(document.getElementById("menuBtn"));
    bindSearch();
  }

  // El topbar puede montarse después; escuchamos su evento y también DOMContentLoaded
  document.addEventListener("corpus-topbar-ready", bindAll);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindAll);
  } else {
    bindAll();
  }
})();
