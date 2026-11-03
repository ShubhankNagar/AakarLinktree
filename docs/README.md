# Aakar Fabrics: Findings and Build Plan

Research date: 13 October 2026. Exported from the [working document](https://claude.ai/code/artifact/312e7c07-e211-4df3-8492-929ed4763f9f).

## Summary

Aakar's Instagram already brings in buyers, and their questions go unanswered. In the six posts read, 34 of 58 visible comments ask for the price or rent, and none shows a reply from the shop.

- **Build first:** a fabric catalogue website with photos, price per metre, fabric details and FAQs, where every fabric has a WhatsApp enquiry button.
- **Keep separate:** the link page in this repo stays its own page and becomes the front door to the catalogue, WhatsApp, Maps and reviews.
- **Fix now:** the link page renders blank on any phone with "Reduce motion" or "Remove animations" switched on. This was reproduced in Chrome.
- **Do not build:** a cart with online payment, a mobile app, or a paid chatbot.
- **Deadline:** Navratri runs 11 to 20 October 2026 and the first wedding muhurat listed is 21 November 2026. The catalogue should be live before that.

The comment counts, site gaps and link page bugs were observed directly. The market research is weaker: no independent case study of a small-town fabric shop was found, and most published sales-lift numbers come from software vendors.

## Status

Implemented on 14 October 2026, not yet published:

- **Link page:** all eight bugs in [plan/02](plan/02-link-page-improvements.md) are fixed, plus source tagging (`?src=`), a catalogue button, a share image and business details for search engines. Analytics, shop hours and Hindi lines are not done; they need input from the shop.
- **Catalogue:** first version built in [`catalogue/`](../catalogue/README.md) with the 19 fabrics from the existing site. Prices are empty except Chinon.
- **Not started:** outfit cost estimator, rental lookbook, stitching order tracker.

Two findings were corrected after the first version of this document: the existing site does publish one fabric price (Chinon), and it does have model-style previews for six fabrics.

## Contents

### Findings

What was observed about the business and its market.

- [Business profile](findings/01-business-profile.md)
- [Instagram findings](findings/02-instagram.md)
- [Existing website findings](findings/03-existing-website.md)
- [Link page findings](findings/04-link-page.md)
- [Google, Facebook and address findings](findings/05-google-facebook-address.md)
- [Market research](findings/06-market-research.md)

### Plan

What to build, what to change, and what to leave alone.

- [Catalogue website](plan/01-catalogue-website.md)
- [Link page improvements](plan/02-link-page-improvements.md)
- [Other builds and free setup](plan/03-other-builds-and-free-setup.md)
- [What not to build](plan/04-what-not-to-build.md)

### Reference

How far to trust each finding, open questions, and sources.

- [Evidence quality and open questions](reference/evidence-and-open-questions.md)
- [Sources](reference/sources.md)
