# MinMax Security — static site

Plain HTML/CSS/JS, no build step. Works on GitHub Pages as-is.

## Structure

```
index.html            Home (landing page: hero + about)
guides.html           (to build)
posts.html            (to build)
resources.html        (to build)
contact.html          (to build)
404.html              GitHub Pages not-found page
CNAME                 Custom domain (www.minmaxsecurity.com)
.nojekyll             Tells GitHub Pages to serve files as-is
assets/
  css/tokens.css      Colors, fonts, spacing (light + dark themes)
  css/base.css        Reset, type, buttons, cards, grid helpers
  css/blocks.css      Header, footer and each page block, one commented section each
  js/site.js          Site name, LinkedIn link, navigation menu
  js/layout.js        Shared header + footer and the icon set
  js/main.js          Theme toggle, mobile menu, small behaviours
  img/                Your images
```

## Adding a new page

1. Copy `index.html` to e.g. `guides.html`.
2. Set `<body data-page="guides">` (matches the `id` in `site.js`, so the menu item is highlighted).
3. Replace what's inside `<main>` with that page's blocks. Keep the header/footer placeholders and the three scripts.

The menu is already set to Home, Guides, Posts, Resources and Contact. Edit `nav` in `assets/js/site.js` to change it everywhere.

## Blocks

Each section in a page is `<section class="block">…</section>`, fenced by a `BLOCK:` comment.
Copy one to add a section, delete one to remove it. `block--alt` gives the alternate background.
Helpers: `container`, `container--narrow`, `grid grid--2|3`, `card`, `btn btn--primary|ghost`, `kicker`, `icon-chip`.
Icons: `<span data-icon="shield"></span>`. The available names are in `layout.js` (`ICONS`).

## Theme

Edit the colors in `tokens.css`. `:root` is the light theme (default) and `[data-theme="dark"]` is the dark theme.

## Deploy to GitHub Pages

1. Push these files to the root of a repo.
2. Go to **Settings → Pages**. Under Source choose *Deploy from a branch*, then branch `main`, folder `/ (root)`.
3. Keep the `CNAME` file. At your DNS provider, point `www` (CNAME record) to `<your-username>.github.io`
   and add GitHub's A records for the apex domain. Then turn on **Enforce HTTPS**.

Preview locally: run `python3 -m http.server` in this folder, then open http://localhost:8000.
