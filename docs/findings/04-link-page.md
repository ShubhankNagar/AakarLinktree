# Link page findings

The repo is one static link-in-bio page, live on GitHub Pages at [shubhanknagar.github.io/AakarLinktree](https://shubhanknagar.github.io/AakarLinktree/) and identical to the code in the repo.

| Item | Current state |
| --- | --- |
| Files | `index.html`, `style.css`, `script.js`, three logo images. No build step, no framework |
| Last change | 1 May 2026 (three commits in total) |
| Header | Logo, आकार, "Aakar Fabrics", tagline, a "5.0 Google Rating" badge typed in by hand |
| Buttons, in order | WhatsApp, Rate Us on Google, Visit the Boutique, Call Us, Instagram, Facebook |
| WhatsApp message | Prefilled "Hello Aakar Fabrics!" on the main button; empty on the floating button |
| Review button | Opens Google's write-a-review box directly, using the shop's place ID |
| Extras | Share button, floating WhatsApp button on scroll, gold particle animation, 3D tilt on cards |
| Outside dependencies | Google Fonts (three families) and the vanilla-tilt script from a CDN |
| Footer | "© 2025" and a small, faint link to the WordPress site |
| Measurement | None. There is no way to know how many people open the page or which button they tap |

- **It may not be the main bio link.** The Instagram bio shows a Google Maps link first and hides a second link. Whether this page is that second link could not be seen.
- **It does not lead to products.** The only route to the fabric pages is the faint footer link.
- **The second button suits the shop counter, not Instagram.** A new visitor from a reel has nothing to review yet.

The bugs and suggested changes are listed in [Link page improvements](../plan/02-link-page-improvements.md).
