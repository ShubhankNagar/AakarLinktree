# Catalogue website

A full catalogue with fabric details, model photos, FAQs and prices can be built, and it is the first thing to build. The earlier advice was against a cart with online payment, not against a catalogue.

## How it works for a customer

1. She sees a reel. The caption and a pinned comment carry the fabric's code and a link.
2. The link opens that fabric's page: photos, price per metre, details, FAQs.
3. She taps the WhatsApp button. The message arrives prefilled with the fabric code, so the shop knows what she wants.
4. The shop confirms stock and she visits, or pays by UPI if she is ordering from a distance.

## What each fabric page holds

| Field | Example | Why it is there |
| --- | --- | --- |
| Code and name | AF-112, Velvet embroidery, wine | Links the reel, the page and the WhatsApp message |
| Photos | Close-up, full drape, on a model or dress form | Close-up shows the work; the drape shows the fall |
| Price per metre | ₹\_\_\_ per metre, with the date it was last checked | The question asked in 34 of 58 comments |
| Width | 44 inch | Decides how many metres are needed |
| Colours in stock | Wine, bottle green, navy | Avoids a wasted visit |
| Wash care | Dry clean only | Asked in the comments |
| Suits | Lehenga, blouse, jacket | Helps a buyer who has an occasion, not a fabric, in mind |
| Metres needed | Lehenga 4 to 5 m, blouse 1 m | Turns a per-metre price into an outfit cost |
| Stitching | Available, from ₹\_\_\_, ready in \_\_\_ days | Asked in the comments |
| Stock flag | In stock or sold out | Keeps old pages honest |
| Reel | Embedded or linked | Shows the fabric moving |
| WhatsApp button | "Hi, I want AF-112 Velvet embroidery (wine)" | The one action on the page |

The example values are placeholders and the blanks are the shop's to fill; apart from Chinon (₹275 to ₹375 per metre), no fabric price or stitching charge is published today.

## Model photos

The shop's site already has model-style previews for six fabrics, added in August 2026; they look AI-generated. The other thirteen fabrics have none, so the options below still apply.

| Option | Cost | Trade-off |
| --- | --- | --- |
| Customer photos in finished outfits, with permission | Free | The most convincing proof; needs asking each customer |
| Fabric draped on the shop's dress form | Free | Quick and truthful; less glamorous than a model |
| The owner or family wearing finished pieces | Free | Builds trust and matches the reel that did best |
| AI-generated previews from a fabric photo | Free up to about 5 a day | Fast, but colour and fall can differ from the real cloth, so each image must be labelled as an illustration |
| Photos from suppliers or the internet | Free | Not recommended: the customer is shown something the shop did not make |

## FAQs

- **Per fabric:** washable or dry clean, lining needed or not, matching dupatta available, metres for each garment.
- **Shop-wide:** stitching and charges, delivery time, alterations, rental terms and deposit, shop hours, payment methods, exchange policy on cut fabric, orders from outside Kota.
- **Source:** start with the questions already asked in the Instagram comments, in the same Hinglish customers use.

## Keeping it up to date

A catalogue that shows sold-out fabric does more harm than no catalogue, and this is the main risk.

- **The owner edits a Google Sheet on her phone.** One row per fabric; the site reads the sheet, so no code change is needed for a price or stock change.
- **One habit:** every new reel gets a new row before it is posted.
- **Start small.** Begin with the fabrics in the last 15 to 20 reels, not the whole shop.
- **Photos are the hand-off.** The simplest first version has the owner send photos on WhatsApp and the developer add them. A self-service upload can come later.

## Where to build it

| Option | Cost | For | Against |
| --- | --- | --- | --- |
| New static site fed by a Google Sheet, on GitHub Pages | Free | Fast on cheap phones, full control, same tools as the link page | Photos need a developer at first |
| Extend the existing WordPress site | Free if the login and hosting are available | Nineteen fabric pages already exist | Depends on who controls colorsmesh.com; heavier pages |
| WhatsApp Business catalogue only | Free | The owner can do it alone today | No search visibility, no FAQs, reported cap of 500 items |

Recommended: the static site as the main catalogue, with the same items mirrored in the WhatsApp catalogue. The WordPress fabric pages can redirect to it once it is live.

## Why no cart or online payment

- **Cut fabric cannot be returned,** so a wrong colour or feel becomes a dispute.
- **Buyers judge fabric by touch,** and the commenters are local enough to visit.
- **Shipping, returns and online tax paperwork** add daily work for a small shop.
- **WhatsApp plus UPI already covers** the occasional distant order.

## Effort

About 2 to 3 days of development for a first version. The larger job is the shop's: photographing each fabric and writing down its price, width and care.
