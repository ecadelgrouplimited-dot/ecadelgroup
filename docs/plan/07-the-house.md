# 07 The House HMS

The page at `/platforms/the-house-hms` sells our own hotel system. One goal: **an owner asks for a demo.**

## Where things are

- Words, pictures and the demo message: `lib/the-house.ts`
- Interactive parts: `components/house/`
- Colours: `.the-house` in `app/globals.css`. Ink, paper and a lit door, from the product's own brand
- The card in the list of platforms: `lib/platforms.ts`, with `ownPage: true`

## How it persuades

1. **The promise**, with the lit door.
2. **Before and after**, in the owner's own words.
3. **One guest, one night**, with the real screens.
4. **Pull the cable.** The visitor cuts the internet and sees who can still work.
5. **Screens by job**, then the **twelve parts** for their kind of business.
6. **Reberon Hotel**, the first users, with the approved quote.
7. **The demo request.** They press what fits and the message writes itself. What they choose anywhere on the page is used by every demo button.

## What it may claim

Only what the manuals (`the-house-hms/apps/admin/public/manuals`) and `docs/FEATURES.md` in that project say exists. Check these when the product changes:

| On the page | True until |
| --- | --- |
| Stage "Open for demos" | Anyone can download and start alone |
| The server in the building is new and tested by us | It has run at a real business |
| Price given in writing after we know the size | Plans and prices are decided |
| English only | Another language ships |
| Payroll rules for Uganda, Kenya and Tanzania | A country is added |

## Pictures

They come from the manuals and show Demo Lodge, a made-up business. Never use a screen from a real customer. To renew one: `pdfimages -all <manual>.pdf <folder>`, crop, save as WebP in `public/assets/house/`.
