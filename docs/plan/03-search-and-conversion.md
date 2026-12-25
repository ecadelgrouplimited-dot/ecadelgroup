# 03 Search and conversion

## One page, one search intent

| Page | Main search |
| --- | --- |
| `/services/hotel-management-system` | hotel management system in Uganda |
| `/work/reberon-hotel` | Reberon Hotel, hotel software example Uganda |
| `/services/business-management-systems` | custom business management software Uganda |
| `/services/websites-and-booking` | website design and online booking Uganda |
| `/services/ai-assistants` | AI assistant for business, WhatsApp AI |
| `/services/technology-consultancy` | technology consultancy Uganda |
| `/services/hosting-and-support` | website hosting and domains Uganda |
| `/platforms/akili-os` | Akili OS, agent harness |

These are chosen by judgement. Check them against Search Console after launch.

## Built into every page

- Its own title, description, canonical address and sharing picture
- Structured data: organisation and website once, then breadcrumbs, services, products, client work and questions where they belong
- Text rendered on the server, so it can be read without JavaScript
- Links between a service, the projects that prove it, and back
- A sitemap generated from the same data as the pages

## How a visitor becomes a lead

1. **WhatsApp button on every page.** The message is already written and names the page they were on.
2. **Project brief form.** A link from a project or service fills in the subject.
3. **A demo, not a sales call.** Reberon's page offers a 20-minute demo using the visitor's own rooms and menu.
4. **Proof next to the claim.** Service pages show the project that proves them.

## What we measure

Counting is our own, in `app/api/event/route.ts`. No cookie, no address, no device details, and nothing if the browser asks not to be tracked. Read it on the server with `npm run visits`.

| Event | Why |
| --- | --- |
| Page view, and the site the visitor came from | What brings people |
| WhatsApp pressed, with page | Main lead signal |
| Brief sent, with subject | Second lead signal |
| Visit to a client's site | Interest in proof |
| Theme, language and scene chosen | Whether those features matter |

Then ask every new lead how they found us. With a small number of leads, that answer is worth more than a chart.

## After launch

1. Verify the domain in Google Search Console and submit the sitemap.
2. Ask Reberon Hotel to link to its project page from its footer.
3. Create a Google Business Profile for Kampala.
4. Add one client story a month.
