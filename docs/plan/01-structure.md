# 01 Structure

The old site was one long page. Search engines could rank only one URL, and a hotel owner had to scroll past seven platforms to find hotel work. Each subject now has its own page.

| Page | Job | Source |
| --- | --- | --- |
| `/` | Show proof quickly, then start a conversation | `app/(site)/page.tsx` |
| `/work` | All client projects, filtered by sector | `lib/projects` |
| `/work/[slug]` | One page per client | `lib/projects` |
| `/services` | What we do, and how a project runs | `lib/services.ts` |
| `/services/[slug]` | One page per service, written for one kind of buyer | `lib/services.ts` |
| `/platforms` | Products the group owns | `lib/platforms.ts` |
| `/platforms/[slug]` | One page per product | `lib/platforms.ts` |
| `/labs` | Research | existing section |
| `/about` | Company, leadership, vision | existing sections |
| `/contact` | Project brief, WhatsApp, phone, email | existing form |
| `/legal` | Policies | unchanged |

## The landing page, in order

1. The blackout: a street that stays open when the power goes
2. Why we exist: what imported software assumed, and what is true here
3. Any kind of system, at any size
4. Where people usually start: twelve services in four groups
5. Reberon Hotel, then three more clients
6. Our own platforms
7. Client words
8. Next step

How a project runs, and the common questions, are on `/services`.

## Old links

Old links used anchors (`/#services`). Browsers never send the part after `#` to the server, so a server redirect can't catch them. `components/LegacyHashRedirect.tsx` handles them in the browser.

## Adding a page of a known kind

Add an entry to the data file. The page, its search details, its sitemap entry and the links to it appear by themselves.
