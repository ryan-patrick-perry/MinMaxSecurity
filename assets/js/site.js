/* ==========================================================================
   SITE CONFIG (assets/js/site.js) — name, links and the navigation menu.
   Edit here and the header + footer update on every page.
   `href` is relative to the site root (no leading slash).
   `id` must match the data-page attribute on that page's <body>.
   ========================================================================== */

window.SITE = {
  name: "MinMax Security",
  tagline: "Minimize risk. Maximize usability.",
  linkedin: "https://www.linkedin.com/in/ryan-patrick-perry/",

  nav: [
    { id: "home",      label: "Home",      href: "index.html" },
    { id: "guides",    label: "Guides",    href: "guides.html" },
    { id: "posts",     label: "Posts",     href: "posts.html" },
    { id: "resources", label: "Resources", href: "resources.html" },
    { id: "contact",   label: "Contact",   href: "contact.html" }
  ]
};
