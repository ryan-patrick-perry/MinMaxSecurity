/* ==========================================================================
   LAYOUT — shared header + footer ("template parts") and the icon set.
   Every page includes:
     <header data-part="header"></header>
     <footer data-part="footer"></footer>
   and sets <body data-page="home|posts|resources|contact"> so the
   current menu item is highlighted. Pages in sub-folders also set
   <html data-root="../"> so links resolve.
   ========================================================================== */

(function () {
  const ROOT = document.documentElement.dataset.root || "";
  const PAGE = document.body.dataset.page || "";
  const S = window.SITE;

  // Icon set (Lucide-style outlines, MIT). Use in HTML: <span data-icon="shield"></span>
  const svg = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  window.ICONS = {
    shield:   svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'),
    shieldCheck: svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'),
    book:     svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'),
    route:    svg('<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>'),
    users:    svg('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
    arrow:    svg('<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>'),
    linkedin: svg('<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>'),
    award:    svg('<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/>'),
    key:      svg('<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/>'),
    search:   svg('<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'),
    terminal: svg('<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>'),
    fileText: svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>'),
    lock:     svg('<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
    sun:      svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon:     svg('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'),
    menu:     svg('<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>')
  };
  const I = window.ICONS;

  const navLinks = S.nav.map(n =>
    `<li><a href="${ROOT}${n.href}"${n.id === PAGE ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("");

  const logo = `
    <a class="logo" href="${ROOT}index.html" aria-label="${S.name} home">
      <svg class="logo__mark" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 2.5 4.5 7v8.2c0 7.1 4.9 12 11.5 14.3 6.6-2.3 11.5-7.2 11.5-14.3V7L16 2.5z" fill="currentColor"/>
        <path d="M10 18.5v-6l3 3.2 3-3.2 3 3.2 3-3.2v6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span>MinMax <span class="logo__sub">Security</span></span>
    </a>`;

  const header = document.querySelector('[data-part="header"]');
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="container site-header__inner">
        ${logo}
        <nav class="site-nav" id="site-nav" aria-label="Main"><ul>${navLinks}</ul></nav>
        <button class="icon-btn" type="button" data-theme-toggle aria-label="Switch between light and dark theme">${I.moon}</button>
        <button class="icon-btn nav-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Open menu">${I.menu}</button>
      </div>`;
  }

  const footer = document.querySelector('[data-part="footer"]');
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container site-footer__inner">
        ${logo}
        <nav aria-label="Footer"><ul>${navLinks}<li><a href="${S.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li></ul></nav>
        <small>© <span data-year></span> ${S.name} · ${S.tagline}</small>
      </div>`;
  }
})();
