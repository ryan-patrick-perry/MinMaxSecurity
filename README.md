# MinMax Security — static site

Plain HTML/CSS/JS, no build step. Hosted on Cloudflare Pages, deployed from this GitHub repo.

## Structure Layout

```
index.html            Home (landing page: hero + about)
posts.html            Posts landing page (empty for now; card-grid template is commented inside)
posts/                One HTML file per post (to be created as posts are written)
resources.html        Resources (empty shell for now)
contact.html          About me: headshot, bio, 5 badge slots, LinkedIn badge
404.html              Not-found page (served automatically)
assets/
  css/tokens.css      Colors, fonts, spacing (light + dark themes)
  css/base.css        Reset, type, buttons, cards, grid helpers
  css/blocks.css      Header, footer and each page block, one commented section each
  js/site.js          Site name, LinkedIn link, navigation menu
  js/layout.js        Shared header + footer and the icon set
  js/main.js          Theme toggle, mobile menu, small behaviours
  img/headshot.jpg    Your photo for contact.html (add this file)
  img/badges/         badge-1.png ... badge-5.png for contact.html (add these files)
```

## Adding a new page

1. Copy `index.html` to e.g. `resources.html`.
2. Set `<body data-page="resources">` (matches the `id` in `site.js`, so the menu item is highlighted).
3. Replace what's inside `<main>` with that page's blocks. Keep the header/footer placeholders and the three scripts.

The menu is already set to Home, Posts, Resources and Contact. Edit `nav` in `assets/js/site.js` to change it everywhere.

## Common edits

- **Add the first post:** in `posts.html`, delete the "Empty state" section and uncomment the "Post grid" template beneath it (instructions are in the comment). Each post gets its own file, `posts/<post-slug>.html`, and the card's title link points to it. Pages in `posts/` need `<html data-root="../">` and `../` before asset paths so the header, footer and styles load. To use a cover image, replace the icon `<span>` with `<img src="assets/img/my-cover.jpg" alt="">` (16:9 works best).
- **Add more posts later:** copy one `<article class="card post-card">` block and edit the tag, title, link and excerpt.
- **Headshot:** save a square photo (600x600px or larger) as `assets/img/headshot.jpg`. Other shapes are cropped to a square.
- **Badges:** save square images (about 400x400px, PNG/WebP/SVG, transparent background) as `assets/img/badges/badge-1.png` to `badge-5.png`, and edit each caption and `alt` in `contact.html`. Slots are 140px squares with a caption beneath, and images are scaled to fit. Delete unused `<li>` slots.
- **Job title and bio:** edit the marked lines in `contact.html`.

## Blocks

Each section in a page is `<section class="block">…</section>`, fenced by a `BLOCK:` comment.
Copy one to add a section, delete one to remove it. `block--alt` gives the alternate background.
Helpers: `container`, `container--narrow`, `grid grid--2|3`, `card`, `btn btn--primary|ghost`, `kicker`, `icon-chip`.
Icons: `<span data-icon="shield"></span>`. The available names are in `layout.js` (`ICONS`).

## Theme

Edit the colors in `tokens.css`. `:root` is the light theme (default) and `[data-theme="dark"]` is the dark theme.

## Deploy (Cloudflare Pages)

The site deploys from this repo. Every push to `main` updates the live site at https://minmaxsecurity.com.
Pushes to other branches get their own preview URL and don't affect the live site.

Settings in Cloudflare: framework preset **None**, build command **blank**, output directory **`/`**.
The custom domain and DNS are managed in the Cloudflare dashboard (no `CNAME` file needed).

Preview locally: run `python3 -m http.server` in this folder, then open http://localhost:8000.
