# Fabric Catalogue

A separate page from the link page. It lists the shop's fabrics, and every fabric has a WhatsApp button that sends the fabric's code to the shop.

It is plain HTML, CSS and JavaScript with no build step. Open it through a local server (for example VS Code Live Server), not by double-clicking the file, because it loads its data with `fetch`.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page shell |
| `styles.css` | Styling |
| `app.js` | Loads the data and draws the collection and the single-fabric view |
| `data/fabrics.csv` | The fabrics. One row per fabric |
| `data/shop.json` | Phone, address, services, FAQs, and the Google Sheet link |
| `images/` | Fabric photos |

## Changing a price, stock or detail

Edit `data/fabrics.csv` (it opens in Excel or Google Sheets). The columns are:

| Column | Meaning | Example |
| --- | --- | --- |
| `code` | Unique code, also used in the page link and the WhatsApp message | `AF-102` |
| `name` | Fabric name | `Chinon Embroidery` |
| `summary` | One line under the name | |
| `price` | Price per metre, numbers only. Leave empty to show "Ask price" | `275` |
| `price_to` | Upper price when there is a range | `375` |
| `price_note` | Short note under the price | `Plain ₹275, embroidered ₹375` |
| `width` | Fabric width | `44 inch` |
| `colours` | Colours in stock | `Wine, Navy` |
| `suits` | Outfits it suits, separated by `;`. These become the filter buttons | `Lehenga;Saree` |
| `care` | Wash care | `Dry clean` |
| `in_stock` | `yes` or `no`. `no` shows a "Sold out" badge | `yes` |
| `photos` | Real fabric photos, separated by `;`. The first is the cover | `velvet-embroidery-1.webp` |
| `previews` | Images shown with a "Style preview" label, separated by `;` | |
| `reel` | Link to the Instagram reel | |
| `hidden` | `yes` hides the row without deleting it | |

Empty cells are simply not shown.

## Letting the owner edit from her phone (Google Sheet)

1. Import `data/fabrics.csv` into a new Google Sheet. Keep the header row unchanged.
2. In the Sheet: File, Share, Publish to web, choose the sheet and "Comma-separated values (.csv)", then Publish.
3. Paste the link it gives into `fabricsCsvUrl` in `data/shop.json`.

From then on the page reads the Sheet. If the Sheet cannot be reached, the page falls back to `data/fabrics.csv`, so keep that file reasonably current.

## Adding photos

- Put the file in `images/` and add its name to the `photos` column. A full `https://` link also works.
- For the grid, the page first looks for a small copy named `<name>-t.<ext>` (for example `velvet-embroidery-1-t.webp`, about 440 px wide). If it is missing, the full photo is used.
- Keep photos under about 250 KB. WebP at 800 to 900 px on the long side is enough.
- Only put an image in `previews` if it is an illustration and not a photo of a real finished outfit. The page labels those honestly.

## Linking a reel to a fabric

Each fabric has its own link: `catalogue/#/f/AF-102`. Put that link in the reel's caption or pinned comment so "Price?" has an answer.

## Before this goes live

The starting data was taken from the shop's existing website. These need the owner's confirmation:

- **Chinon price** (₹275 to ₹375 per metre) is from a page written in January 2025.
- **All other prices** are empty and show "Ask price".
- **Care notes** are general guidance for each fabric type, not checked against the stock.
- **Photos** came from the existing site. Some cover photos look like supplier or stock images and should be replaced with photos of the shop's own stock.
- **Width and colours** are empty for every fabric.
- **Rental and stitching wording** in `data/shop.json` is based on the existing site and one Instagram post.
