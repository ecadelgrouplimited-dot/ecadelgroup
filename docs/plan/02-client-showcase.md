# 02 Client showcase

One page draws itself from each client's data. A section with no content disappears, so a small website and a full hotel system both look finished.

- Data shape: `lib/projects/types.ts`
- Client data: `lib/projects/*.ts`
- Page: `app/(site)/work/[slug]/page.tsx`
- Sections: `components/case-study/`

## Sections, in order

Hero, at a glance, highlights, the challenge, what we built, system map, what makes it different, a day with the client, results, client quote, gallery, questions, related work, next step.

The structure comes from the Reberon write-up. Four optional fields were added:

| Field | Why |
| --- | --- |
| `accent` | The page takes on the client's own colour, in light and dark |
| `modules` | An explorable map of a large system's tools |
| `faqs` | Answers a similar buyer would search for |
| `services` | Links the project to the services it proves |

## Rules enforced by the code

- `published: false` removes a client from the list, their page, related work, the sitemap and search data together.
- A project marked `in-development` never shows results.
- A quote shows only when `permission` is `true`.
- With no `liveUrl`, there is no visit button.

## Adding a client

1. Get written agreement to use the name, logo, pictures and words.
2. Put optimised pictures in `public/assets/work/<slug>/` (WebP, 2000 px wide at most).
3. Copy an existing entry in `lib/projects`, fill it in, and leave out what you don't have.
4. Check every picture against the privacy rule.
5. Run `npm run build`.

## Reberon Hotel: picture decisions

| Source | Used? | Reason |
| --- | --- | --- |
| Hotel photographs | Yes, 13 of 152 | |
| Till screen | Yes, cropped | Crop removes takings, open bills and the staff name |
| App groups | Redrawn as the system map | Sharper, readable on phones, can be searched |
| Reservations screen | **No** | Guest names and phone numbers |
| Receipts screen | **No** | Real takings and staff names |
| Financial report | **No** | Real income and occupancy |
| Home screen and duty rounds | **No** | Live operating figures and a staff name |
| SBB categories screen | **No** | A different product, filed in this folder by mistake |

The website, booking and receipt-check pictures were taken from the hotel's public pages.

**Still needed from a demo hotel:** front desk, guest menu on a phone, and the owner's evening report.

## Questions to ask each client

1. What was hardest before we started?
2. What do you do differently now?
3. Which part does your team use most?
4. What can you measure that has improved?
5. May we use your name, logo, pictures and words?
