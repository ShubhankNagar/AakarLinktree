# Link page improvements

The link page should stay a separate, light page and become the front door to the catalogue. It has one serious bug, no measurement, and no route to products.

## How the two pages fit together

- **Link page:** the single link in the Instagram bio, on the shop's QR card and on the Google profile. It loads fast and offers five or six choices.
- **Catalogue:** its own set of pages for fabrics, rental and FAQs. The link page's first or second button opens it.
- **Same address for both.** For example the link page at the site root and the catalogue under `/fabrics`. Search engines and share previews then treat them as one business.

## Bugs to fix first

| # | Problem | Where | Fix | Status |
| --- | --- | --- | --- | --- |
| 1 | The page is blank when the phone has "Reduce motion" or "Remove animations" on. Every item starts invisible and is revealed only by an animation, and the reduced-motion rule turns all animations off | `style.css` lines 418 to 425 and 462 to 464 | Under reduced motion, show the items without animating. Better: make items visible by default and let the script add the hidden starting state | Reproduced in Chrome: only the background and share button appear |
| 2 | The same rule hides everything if the script fails to load or JavaScript is off | Same lines, plus `script.js` lines 5 to 19 | Covered by the fix above | Follows from the code; not rendered in a test |
| 3 | Links shared on WhatsApp show no preview image, because the preview image is given as a relative path | `index.html` line 14 | Use the full web address, add a page address tag, and make a 1200 by 630 share image | Read in the code; preview not tested on a phone |
| 4 | The gold particle animation keeps running under reduced motion and for as long as the page is open | `script.js` from line 112 | Do not start it under reduced motion; consider stopping it after a few seconds | Seen running in the reduced-motion test |
| 5 | Pinch-to-zoom is switched off | `index.html` line 6 | Remove `maximum-scale` and `user-scalable=no` | Read in the code |
| 6 | The floating WhatsApp button opens an empty chat | `index.html` line 206 | Give it the same prefilled message as the main button | Read in the code |
| 7 | The footer says 2025 | `index.html` line 195 | Set the year from the script | Read in the code |
| 8 | The Instagram link carries a personal share-tracking code | `index.html` line 152 | Link to the plain profile address | Read in the code |

## Measurement

| Change | Detail |
| --- | --- |
| Add free analytics | A tool that counts visits and button taps, such as Google Analytics 4 or Microsoft Clarity |
| Tag each entry point | Use `?src=ig` in the bio, `?src=shop` on the counter QR and `?src=google` on the Google profile, so the numbers show where visitors come from |
| Carry the source into WhatsApp | Prefill "Hi, I found you on Instagram" or "...from Google", so the shop sees the source in the chat itself |

## Content and structure

| Change | Detail |
| --- | --- |
| Add a catalogue button | "See fabrics and prices" as the first or second button, once the catalogue exists |
| Add rental and stitching buttons | Both are asked about in comments and neither appears on the page |
| Reorder by entry point | Show "Rate us on Google" first only when the page opens from the shop QR; move it down for Instagram visitors |
| Show three or four new fabrics | Small photos with price, read from the same sheet as the catalogue |
| Add shop hours | With an "open now" or "opens at" line |
| Make the rating real | Show the review count beside the 5.0 and link the badge to the reviews |
| Reword the WhatsApp line | "Ask price, stock or stitching" says more than "For custom orders and styling" |
| Add Hindi or Hinglish lines | Customers write in Hinglish; the page is English only apart from the name |
| Make it the one bio link | The Instagram bio currently leads with a Maps link |
| Shorten the address | Free: a GitHub Pages address named after the shop. Paid: its own domain, the only item here with a yearly cost |

## Search and sharing

| Change | Detail |
| --- | --- |
| Add business details for search engines | Structured data with name, address, phone, hours, map location and social links |
| Fix the address | One spelling and the correct pincode, matching the Google listing |
| Add a canonical address tag | So search engines index one address for the page |
| Add proper icons | A small favicon and a home-screen icon; the page now uses the 900-pixel logo for both |

## Speed and tidying

| Change | Detail |
| --- | --- |
| Test on a low-cost Android phone | Six blurred glass cards, two rotating gradients and a live canvas may stutter; this was not measured |
| Drop the tilt script on touch screens | It is loaded from an outside server for an effect that does little on a phone |
| Trim fonts | Three font families load from Google Fonts; fewer weights would load faster |
| Remove unused files and styles | `logo.jpg` and `Logo Golden Shadow.png` (208 KB) are not used by the page; the `.link-card__arrow` style has no matching element |
| Handle a failed copy | The share button's copy-link fallback has no error handling (`script.js` line 72) |
