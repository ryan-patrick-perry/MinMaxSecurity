/* ==========================================================================
   MAIN — small, independent behaviours. Each one only runs if the elements
   it needs are on the page, so any page can include this file.
   ========================================================================== */

(function () {
  const S = window.SITE;
  const I = window.ICONS;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.documentElement.classList.add("js");

  /* ---- Light/dark theme (remembers the choice when storage is available) ---- */
  const themeBtn = document.querySelector("[data-theme-toggle]");
  const applyTheme = (t) => {
    document.documentElement.setAttribute("data-theme", t);
    if (themeBtn) themeBtn.innerHTML = t === "dark" ? I.sun : I.moon;
  };
  applyTheme(document.documentElement.getAttribute("data-theme") || "light");
  if (themeBtn) themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("mm-theme", next); } catch (e) {}
  });

  /* ---- Mobile menu ---- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    const set = (open) => { nav.dataset.open = open; toggle.setAttribute("aria-expanded", open); };
    toggle.addEventListener("click", () => set(nav.dataset.open !== "true"));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  }

  /* ---- Icons: <span data-icon="shield"></span> ---- */
  document.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = I[el.dataset.icon] || ""; });

  /* ---- Config links: <a data-link="linkedin"> ---- */
  document.querySelectorAll("[data-link]").forEach(a => { if (S[a.dataset.link]) a.href = S[a.dataset.link]; });

  /* ---- Current year ---- */
  document.querySelectorAll("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ---- Reveal on scroll ---- */
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduceMotion) {
    els.forEach(e => e.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(e => io.observe(e));
  }
})();
