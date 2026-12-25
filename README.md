# ECADEL GROUP LIMITED — Website

**Live at:** [ecadelgroup.com](https://ecadelgroup.com)  
**Stack:** Next.js 15 · TypeScript · Tailwind CSS · Framer Motion  
**Hosting:** Hostinger VPS — Ubuntu 24.04 LTS  
**Repository:** `github.com/ecadelgrouplimited-dot/ecadelgroup`

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Local Development](#3-local-development)
4. [Project Structure](#4-project-structure)
5. [Pages — Where the Content Lives](#5-pages--where-the-content-lives)
6. [Making Content Changes](#6-making-content-changes)
7. [Theme](#7-theme)
8. [Contact Form & Email](#8-contact-form--email)
9. [Deployment — GitHub to VPS](#9-deployment--github-to-vps)
10. [Environment Variables](#10-environment-variables)
11. [SEO — How It Works](#11-seo--how-it-works)
12. [SSH Key Management](#12-ssh-key-management)
13. [VPS Server Reference](#13-vps-server-reference)
14. [Troubleshooting](#14-troubleshooting)
15. [Platforms & Client Projects](#15-platforms--client-projects)
16. [Quality Invariants (audited, not assumed)](#16-quality-invariants-audited-not-assumed)

---

## 1. Project Overview

This is the official corporate website for **ECADEL GROUP LIMITED** — a digital infrastructure and systems conglomerate headquartered in Kampala, Uganda.

The site showcases:
- The group's platforms (Akili OS, Smart Business Book, Kazi OS, SafeRoad UG, Hapa, PROSEQ). PAME AI is paused: see `paused` in `lib/platforms.ts`
- What the company builds: any kind of software, at any size, for African conditions
- Delivered client projects (FLEETS.HQ, Reberon Hotel & "The House" HMS, Neptune Guards Ltd, Reberon Investments, 256 Logistics, Einstein Rising Canada, Simon Sharp, Ambrosoli)
- ECADEL LABS — the research and innovation engine
- Client testimonials
- Leadership team
- Contact form with real email sending via Hostinger SMTP

The company profile document lives at `docs/ecadel_group_profile.html` — a standalone, print-ready HTML file used for investor and partner presentations.

---

## 2. Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Email | Nodemailer (Hostinger SMTP) |
| Fonts | Inter (body) · Space Grotesk (display) · Instrument Serif (pull-quotes) |
| Runtime | Node.js 20 LTS |
| Process Manager | PM2 |
| Web Server | Nginx (reverse proxy) |
| SSL | Let's Encrypt (auto-renews) |
| Hosting | Hostinger VPS — Ubuntu 24.04 LTS |

---

## 3. Local Development

### Prerequisites
- Node.js 18+ (use [nvm](https://github.com/nvm-sh/nvm) to manage versions)
- npm

### Setup

```bash
# 1. Clone the repo
git clone git@github-ecadel:ecadelgrouplimited-dot/ecadelgroup.git
cd ecadelgroup

# 2. Install dependencies
npm install

# 3. Create local environment file
cp .env.example .env.local
# Edit .env.local and add real SMTP credentials

# 4. Start development server
npm run dev
```

The site runs at **http://localhost:3000**

### Available Scripts

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Create production build |
| `npm run start` | Start production server locally |
| `npm run lint` | Run ESLint |
| `npm run audit` | Responsive audit — no horizontal overflow, nav fits, form fields labelled (needs `npm run start` running, and Chrome) |
| `npm run audit:scroll` | Scroll audit — asserts vertical scrolling works, horizontal scrolling is impossible, and fixed/scroll-driven behaviour survives the viewport clip |
| `npm run audit:reduced-motion` | Accessibility audit — asserts nothing keeps moving and the native cursor returns |

There is no unit-test suite; `npm run lint` is the automated gate, and the three `npm run
audit*` scripts are how layout, scroll and accessibility regressions get caught (see §16).
Always restart the server after a build before auditing — a running `next start` keeps its
old chunk manifest, the stylesheet 404s, and an unstyled page audits clean.

---

## 4. Project Structure

```
app/
├── layout.tsx            # <html>, fonts, theme script, organisation schema, visit counts
├── (site)/               # every page with the shared header, footer and WhatsApp button
│   ├── layout.tsx
│   ├── page.tsx          # landing page
│   ├── work/             # all client work, and work/[slug] for each project
│   ├── services/         # all services, and services/[slug]
│   ├── sectors/[slug]    # guides for hotels, transport and security companies
│   ├── platforms/        # our own products, and platforms/[slug]
│   ├── about/  labs/  contact/
├── (language)/[lang]/    # /sw and /fr, one full page each
├── legal/                # privacy, terms, cookies, DPA (own header)
├── api/contact/route.ts  # saves and emails enquiries
├── api/event/route.ts    # counts visits, no cookies
├── not-found.tsx  sitemap.ts  globals.css
components/
├── story/                # the scene of African realities and the sections that tell why we exist
├── site/                 # header, footer, cards, theme switch, WhatsApp button
├── case-study/           # the parts a client page is built from
├── sections/             # leadership and contact form
lib/                      # THE CONTENT — edit here first
├── site.ts               # phone, WhatsApp, email, menu
├── projects/             # one file for Reberon Hotel, others.ts for the rest
├── services.ts  platforms.ts  testimonials.ts
├── realities.ts  sectors.ts  translations.ts  languages.ts
├── seo.tsx  theme.ts  mail.ts  store.ts  events.ts
docs/plan/                # the plan for this site, and what comes next
```

`projects_assets/` holds raw client material and is ignored by Git. Never copy a file from
it to `public/` without checking it for guest, staff or money details.

---

## 5. Pages — Where the Content Lives

| Page | Content |
|------|---------|
| `/` | `app/(site)/page.tsx`, plus the lists below |
| `/work`, `/work/[slug]` | `lib/projects/` |
| `/services`, `/services/[slug]` | `lib/services.ts` |
| `/platforms`, `/platforms/[slug]` | `lib/platforms.ts` (`components/AkiliDetails.tsx` for the extra Akili OS sections) |
| `/about`, `/labs` | `app/(site)/about/page.tsx`, `app/(site)/labs/page.tsx`; people in `components/sections/Leadership.tsx` |
| `/sectors/[slug]` | `lib/sectors.ts` |
| `/sw`, `/fr` | `lib/translations.ts` |
| The scene on the home page | `lib/realities.ts` |
| `/contact` | `components/sections/Contact.tsx` |
| Menu, phone, WhatsApp number | `lib/site.ts` |

---

## 6. Making Content Changes

### Add a client project
1. Put its pictures in `public/assets/work/<slug>/`.
2. Add a `Project` to `lib/projects/others.ts`, or give it its own file and list it in
   `lib/projects/index.ts`. `lib/projects/types.ts` explains every field.
3. Build. The page, card, filter, sitemap entry, share data and related links follow.

Only the basics are required. A section without data does not appear, so a small website
gets a short page and a hotel gets the full one. `reberon-hotel.ts` shows every section.

Rules for client pages:
- The client agrees in writing before the page goes live.
- No real customer names, bookings or income in any picture. Use a demo account.
- Every number can be proved. Otherwise leave it out.
- A project still being built says "In development" and shows no results.
- A quote shows only when `permission` is `true`.
- Add `liveUrl` only when the address works.

### Change a platform or a service
Edit `lib/platforms.ts` or `lib/services.ts`. Set `paused: true` to take a platform off the site
without deleting it.

Akili OS facts come from <https://akilios.dev/docs/>. Check there before changing them.

### Add a testimonial
Edit `lib/testimonials.ts`, with written approval from the person named.

### Update the company profile document
`docs/ecadel_group_profile.html` is a standalone file. Open it in a browser to preview it,
and update the version number in its footer.

---

## 7. Theme

With no choice made, the site follows the sun in Kampala: light from 07:00 to 19:00 there. The
reality shown on a page also sets its accent colour, in `app/globals.css` under "Realities".

The idea behind the design is in [docs/plan/06-story.md](docs/plan/06-story.md). Read it before changing the look.

Colours are variables in `app/globals.css`: one set for dark, one for light. Use the Tailwind
names (`bg-obsidian`, `text-softwhite`) and both themes work. A fixed colour such as
`#0A0C12` will be wrong in one of them. `snow` and `ink` never change, for text on photos.

`lib/theme.ts` must stay a plain file, never `"use client"`. Its text goes in `<head>`; when
it came from a client file, one visit in five re-rendered the whole page (React error #418).

---

## 8. Contact Form & Email

An enquiry is **saved first and emailed second**, so a mail fault can't lose one.

1. The form posts to `app/api/contact/route.ts`, which checks it and saves it to `data/enquiries.jsonl` on the server.
2. The team is told through the Ecadel mailbox (`lib/mail.ts`).
3. If the mailbox refuses the login, the server's own mailer sends the notice instead, from `FALLBACK_FROM`. The visitor gets no receipt in that case.
4. If nothing can be saved or sent, the visitor is offered WhatsApp with their message already written.

Read the messages on the server:

```bash
cd /var/www/ecadelgroup
runuser -u ecadel -- npm run enquiries        # the last 20
runuser -u ecadel -- npm run visits           # page views and leads this month
```

A message marked **NOT EMAILED** has to be answered from there.

### When the log says "535 Authentication failed"

The mailbox password in `.env.local` is wrong. Set a new password for `ecadel@ecadelgroup.com` in Hostinger (hPanel, Emails), then:

```bash
nano /var/www/ecadelgroup/.env.local          # change SMTP_PASS
systemctl restart ecadelgroup
```

`data/` is private and is not in Git. The deploy script leaves it alone.

---

## 9. Deployment — GitHub to VPS

### Standard deployment (after any code change)

```bash
# 1. On your local machine — make changes, then:
git add .
git commit -m "Your change description"
git push

# 2. SSH into the VPS
ssh root@72.62.185.212

# 3. Run the deploy script
cd /var/www/ecadelgroup && ./deploy.sh
```

The `deploy.sh` script does this automatically:
```
backup → reset tracked files → purge junk → git pull → npm install → npm run build → systemctl restart ecadelgroup
```

> **Correction — this repo previously documented pm2, and it was wrong.**
> The site is supervised by **systemd**, not pm2:
> `/etc/systemd/system/ecadelgroup.service` runs
> `npm start -- -H 127.0.0.1 -p 3000` as the unprivileged user **`ecadel`**,
> behind nginx. pm2 is not installed on the VPS.
>
> Two things to know before deploying by hand:
>
> 1. **Never start a second server on port 3000.** This VPS runs 13 other
>    projects (3001, 3005, 3300, 4500, 8000, 8787/8788, …). A stray
>    `pm2 start … --port 3000` or a manual `next start` collides with the live
>    site, and nginx may end up proxying to the wrong process.
> 2. **Run the build as `ecadel`, not root.** The unit sets
>    `ProtectSystem=strict` with `ReadWritePaths=/var/www/ecadelgroup`, so a
>    root-owned `.next/` cannot be written by the service and the site breaks on
>    the next request. `deploy.sh` uses `runuser -u ecadel` for this reason.
>
> The script also takes a backup before touching anything, restores tracked
> files to their committed state, and purges defacement artefacts (see §16).

> **Expect `package-lock.json` to show as modified on the server.** The local
> toolchain is newer (node 24 / npm 11) than the VPS (node 22 / npm 10.9.8), and
> npm 11 records `libc` fields on optional platform-specific packages that npm 10
> strips again on install. It is metadata only — the resolved versions are the
> same and the build is unaffected.
>
> Do **not** "fix" this by committing the server's version, and do not upgrade
> node/npm on the VPS to match: thirteen other projects build on that box.
> `deploy.sh` resets the file before every pull, so it self-heals; if you want a
> clean tree by hand, `git checkout -- package-lock.json`.

Day-to-day commands:

```bash
systemctl status ecadelgroup       # is it up?
systemctl restart ecadelgroup      # restart (after a manual build)
journalctl -u ecadelgroup -n 50    # why did it fail?
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3000/   # local health check

# Never on this server:
#   pm2 restart ecadelgroup        ← pm2 is not installed here
#   next start -p 3000             ← collides with the running service
```

### First-time deploy on a fresh VPS
If you ever need to set up a new VPS from scratch:

```bash
# On VPS as root:
apt-get update -y
apt-get install -y git curl nginx certbot python3-certbot-nginx

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# There is no process manager to install: each project runs as a systemd
# unit (see /etc/systemd/system/ecadelgroup.service on the existing server).

# Create project directory and clone
mkdir -p /var/www/ecadelgroup
cd /var/www/ecadelgroup
git clone git@github.com:ecadelgrouplimited-dot/ecadelgroup.git .

# Create credentials file (not in git)
nano .env.local
# Add SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS

# Build
npm install
npm run build

# Start under systemd, not pm2. The unit must use User=ecadel on
# 127.0.0.1:3000 with ProtectSystem=strict and
# ReadWritePaths=/var/www/ecadelgroup — otherwise the app cannot write its own
# .next/ cache and fails on the first request. Copy the unit from the existing
# server: /etc/systemd/system/ecadelgroup.service
systemctl daemon-reload
systemctl enable --now ecadelgroup

# Configure Nginx (copy from existing /etc/nginx/sites-available/ecadelgroup.com)
# Then enable SSL:
certbot --nginx -d ecadelgroup.com -d www.ecadelgroup.com --non-interactive --agree-tos -m ecadel@ecadelgroup.com --redirect
```

---

## 10. Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `SMTP_HOST` | Yes | `smtp.hostinger.com` |
| `SMTP_PORT` | Yes | `465` |
| `SMTP_USER` | Yes | `ecadel@ecadelgroup.com` |
| `SMTP_PASS` | Yes | Hostinger email password |
| `FALLBACK_FROM` | No | Sender used by the server's own mailer when the mailbox fails |
| `ENQUIRY_TO` | No | Who receives enquiries. Default: `ecadel@ecadelgroup.com` |
| `DATA_DIR` | No | Where enquiries and visit counts are kept. Default: `data` |

**Local development:** Copy `.env.example` to `.env.local` and fill in real values.  
**VPS production:** File lives at `/var/www/ecadelgroup/.env.local` with `chmod 600` permissions.  
**GitHub:** `.env.local` is in `.gitignore` and must never be committed.

---

## 11. SEO — How It Works

### What's in place
- Each page sets its own title, description, canonical address and share image with `pageMeta` in `lib/seo.tsx`
- Structured data: organisation on every page, plus articles, services, software, breadcrumbs and questions where they apply
- `app/sitemap.ts` lists every project, service and platform automatically
- Old links such as `/#client-work` go to the new pages (`components/LegacyHashRedirect.tsx`)

### After content changes
Update `LAST_UPDATED` in `app/sitemap.ts`.

### Submit to search engines
After deploying changes:
- **Google Search Console:** [search.google.com/search-console](https://search.google.com/search-console) → Submit `https://ecadelgroup.com/sitemap.xml`
- **Bing Webmaster Tools:** [bing.com/webmasters](https://www.bing.com/webmasters)

### Check sitemap is working
```
https://ecadelgroup.com/sitemap.xml
https://ecadelgroup.com/robots.txt
```

---

## 12. SSH Key Management

### Dev machine → GitHub
- **Key file:** `~/.ssh/ecadelgroup_github`
- **SSH alias:** `github-ecadel` (configured in `~/.ssh/config`)
- **Remote URL:** `git@github-ecadel:ecadelgrouplimited-dot/ecadelgroup.git`
- **GitHub account:** `ecadelgrouplimited-dot`

To push:
```bash
git push  # Uses github-ecadel alias automatically
```

### VPS → GitHub (deploy key)
- **Key file on VPS:** `/root/.ssh/ecadelgroup_deploy`
- **Type:** Read-only deploy key on the GitHub repository
- **Purpose:** Allows the VPS to `git pull` from GitHub

### If you need to re-add SSH keys to GitHub
```bash
# Dev machine public key:
cat ~/.ssh/ecadelgroup_github.pub

# VPS deploy key:
ssh root@72.62.185.212 "cat /root/.ssh/ecadelgroup_deploy.pub"
```
Add them at: `github.com → Settings → SSH and GPG Keys`  
Add deploy key at: `github.com/ecadelgrouplimited-dot/ecadelgroup → Settings → Deploy Keys`

---

## 13. VPS Server Reference

| Item | Value |
|------|-------|
| IP | `72.62.185.212` |
| OS | Ubuntu 24.04 LTS |
| SSH user | `root` |
| Project path | `/var/www/ecadelgroup/` |
| PM2 process name | `ecadelgroup` |
| Port | `3000` (proxied by Nginx) |
| Nginx config | `/etc/nginx/sites-available/ecadelgroup.com` |
| SSL cert | `/etc/letsencrypt/live/ecadelgroup.com/` |
| SSL auto-renewal | Handled by certbot systemd timer |
| Environment file | `/var/www/ecadelgroup/.env.local` (chmod 600) |

### Useful VPS commands

```bash
# SSH in
ssh root@72.62.185.212

# Is the app running?
systemctl status ecadelgroup

# Live logs (Ctrl+C to stop)
journalctl -u ecadelgroup -f

# Restart the app
systemctl restart ecadelgroup

# Deploy latest from GitHub
cd /var/www/ecadelgroup && ./deploy.sh

# Check Nginx config
nginx -t

# Reload Nginx (after config changes)
systemctl reload nginx

# Check SSL certificate expiry
certbot certificates

# Manually renew SSL (auto-renews, but if needed)
certbot renew

# Check disk space
df -h

# Check memory
free -h
```

### Adding a second project to this VPS

For each new project (e.g., `example.com`):

1. **Clone the repo** into `/var/www/example/`
2. **Build, then start it as a systemd unit** on a different port (e.g., 3001).
   This is how the existing projects are run. Do NOT use `pm2 start … --port 3001`
   or a bare `next start` in a shell — pm2 is not installed here, and a stray
   process on a port that is already taken (3000!) will collide with a live site.

   ```ini
   # /etc/systemd/system/example.service
   [Unit]
   Description=example.com website
   After=network.target

   [Service]
   Type=simple
   User=example
   Group=example
   WorkingDirectory=/var/www/example
   Environment=NODE_ENV=production
   Environment=PORT=3001
   Environment=HOSTNAME=127.0.0.1
   ExecStart=/usr/bin/npm start -- -H 127.0.0.1 -p 3001
   Restart=always
   RestartSec=5
   # Confine the service to its own directory
   NoNewPrivileges=true
   PrivateTmp=true
   ProtectSystem=strict
   ProtectHome=true
   ReadWritePaths=/var/www/example
   RestrictSUIDSGID=true
   LockPersonality=true

   [Install]
   WantedBy=multi-user.target
   ```

   ```bash
   systemctl daemon-reload
   systemctl enable --now example
   systemctl status example
   ```

   **Check the port is actually free first — this VPS already uses 3000, 3001,
   3005, 3210, 3300, 4500, 8000, 8787 and 8788:**
   ```bash
   ss -tlnp | grep -E ':(3000|3001|3005|3210|3300|4500|8000|8787|8788) '
   ```
3. **Create Nginx config** at `/etc/nginx/sites-available/example.com` — same pattern as `ecadelgroup.com` but with `proxy_pass http://localhost:3001`
4. **Enable and reload:**
   ```bash
   ln -s /etc/nginx/sites-available/example.com /etc/nginx/sites-enabled/
   nginx -t && systemctl reload nginx
   ```
5. **Get SSL:**
   ```bash
   certbot --nginx -d example.com -d www.example.com --non-interactive --agree-tos -m ecadel@ecadelgroup.com --redirect
   ```

Port allocation guide:
- `3000` → ecadelgroup.com (current)
- `3001` → next project
- `3002` → project after that
- etc.

---

## 14. Troubleshooting

### Site is down / the service crashed
```bash
ssh root@72.62.185.212
systemctl status ecadelgroup        # Is it running, and why did it stop?
journalctl -u ecadelgroup -n 50     # Read the error output
systemctl restart ecadelgroup       # Restart it
```

### Build fails on VPS
```bash
cd /var/www/ecadelgroup
npm run build                 # Run manually to see full error output
```
Most common causes:
- TypeScript error in new code → fix locally, push, redeploy
- Missing environment variable → check `.env.local`
- `git pull` blocked by local changes → run `git checkout -- package-lock.json` first

### Contact form not sending emails
```bash
ssh root@72.62.185.212
cat /var/www/ecadelgroup/.env.local        # Verify credentials are there
journalctl -u ecadelgroup -n 50            # Look for SMTP errors
```
Common causes:
- Wrong password in `.env.local`
- Hostinger SMTP port blocked → try port 587 instead of 465
- Email account suspended

### SSL certificate expired
```bash
ssh root@72.62.185.212
certbot renew                 # Manual renewal
systemctl reload nginx
```
Certbot auto-renews, but this runs manually if needed.

### `git push` fails with "Permission denied"
The SSH key might need to be re-added to GitHub:
```bash
cat ~/.ssh/ecadelgroup_github.pub   # Copy this
# Add to github.com → Settings → SSH Keys
```

### Nginx showing 502 Bad Gateway
Nginx is up but the app behind it is not. Check and restart the service:
```bash
ssh root@72.62.185.212
systemctl status ecadelgroup
systemctl restart ecadelgroup
journalctl -u ecadelgroup -n 50
```

Also confirm exactly one process is bound to the port nginx proxies to —
a stray second server on 3000 is the other way this happens:
```bash
ss -tlnp | grep ':3000 '
```

---

## 15. Platforms & Client Projects

The lists are in `lib/platforms.ts` and `lib/projects/`, so they are not repeated here.
FLEETS.HQ was once called the *256 Logistics Compliance Hub*. Treat that name as out of date.

Draft client quotes wait in `docs/testimonial-drafts.md` until the client approves them.

---

## 16. Quality Invariants (audited, not assumed)

This site animates a lot, and it has been attacked once. Four things are easy to break
without noticing, so they are measured or asserted rather than eyeballed. Run the three
audits after any change to a section's layout, entry animations or the nav — and
`deploy.sh` runs its own checks as part of every deploy:

| Command | Asserts |
|---------|---------|
| `npm run audit` | On 13 pages at nine widths (360–1920px): no horizontal overflow, the header fits, one main heading, labelled form fields, every image has `alt` |
| `npm run audit:scroll` | Vertical scrolling works, horizontal scrolling is impossible, the header and WhatsApp button stay in place, the progress bar follows |
| `npm run audit:reduced-motion` | `prefers-reduced-motion` is honoured on 13 pages: native cursor restored, nothing keeps moving |
| `./deploy.sh` (on the VPS) | Static files clean, app responds 200, previous state backed up and rollback printed |

All three need the production server already running (`npm run start`) and launch their own
headless Chrome — set `CHROME_PATH` if Chrome is not on `PATH`.

**1 · The page never scrolls horizontally.** Cards animate in from an `x` offset; until a
card has scrolled into view it sits at that offset, which makes the document wider than the
viewport. Measured at 1280px: with no clipping the viewport can be scrolled **6px** sideways
even though `scrollWidth` reports no overflow — the evidence is invisible to `scrollWidth`,
which is why `npm run audit:scroll` scrolls the page and reads `scrollX` rather than trusting
the layout numbers.

The fix in `app/globals.css` sets `overflow-x: clip` on **both `html` and `body`**. That is
not belt-and-braces — it was measured candidate by candidate, one fresh page load each:

| `overflow-x` set on | `scrollX` after an instant 250px scroll attempt |
|---|---|
| nothing | 6 |
| `html` only | 6 |
| `body` only | 6 |
| **both (`clip`)** | **0** |
| both (`hidden`) | 0, but creates a scroll container |

`clip` rather than `hidden` deliberately: it does not create a scroll container, so
`position: fixed` and `sticky` are unaffected. If you add a big sliding animation, the audit
will tell you if it escapes.

**A trap worth knowing:** if you edit `app/globals.css` and rebuild while `next start` is
still running, the server keeps its old chunk manifest and the stylesheet 404s. The page then
renders *unstyled* — and an unstyled page has no overflow, so the responsive audit will report
a cheerful PASS on a broken page. Both audits now assert the stylesheet actually loaded
(`body` background resolved, no `<link rel=stylesheet>` with a null `.sheet`) and fail loudly
otherwise. **Restart the server after every build before auditing.**

**2 · Reduced motion is honoured.** `prefers-reduced-motion: reduce` must:
- restore the native cursor (`CustomCursor.tsx` + the `@media` gate in `globals.css`),
- freeze the orbit rings and other loops.

CSS alone cannot do the second one — Framer Motion drives transforms from JS and ignores
the media query — so `components/MotionProvider.tsx` wraps the app in
`<MotionConfig reducedMotion="user">`. Put any new global motion policy there.

The custom cursor is also gated on `(hover: hover) and (pointer: fine)`, so a touch or
hybrid device can never end up with the native cursor hidden and nothing drawn in its place.

**3 · The published static files are not defaced.** On 28 August 2026 an
intruder overwrote `public/favicon.ico`, `public/robots.txt` and
`public/site.webmanifest` with a calling card ("Hacked By : AnsBix8" /
Telegram `@deimm1`) and scattered `pwned.txt` markers through every directory
that looked like a web root (`public/`, `out/`, `dist/`, `app/public/`,
`apps/*/public/`, `.next/static/…`). The intruder did not gain SSH access —
no login was recorded in that window, and no key was added to
`authorized_keys` — so the write came through something running as the
`ecadel` user, i.e. the web application.

Consequences to keep in mind:

- `deploy.sh` now deletes `pwned.txt` markers and the stray `apps/`, `dist/`,
  `out/`, `app/public/` directories on every run, and asserts after restarting
  that `/favicon.ico`, `/robots.txt` and `/site.webmanifest` no longer contain
  the defacement strings.
- **The published files are a live, publicly served surface.** Anything that
  can write to `public/` is a defacement vector regardless of how it got there.
  If you re-examine this, start with whatever runs as `ecadel` and can write
  into `/var/www/ecadelgroup`.
- The `next` version on the server was bumped to `15.5.25` on 16 September
  (pm2 was still referenced then). **That version is pinned in `package.json`
  deliberately** — git previously said `15.3.2`, so a naive deploy would have
  silently downgraded production and undone the patch.
- `npm audit` reports 10 advisories (1 low, 2 moderate, 7 high), including
  `nodemailer` — which `app/api/contact/route.ts` uses. Clearing them means
  major bumps (`nodemailer` 8 → 10, `next` 15 → 16 for the bundled `postcss`);
  that is a deliberate piece of work, not a deploy side-effect.

**4 · Forms and images are labelled.** Every enquiry-form field is programmatically
associated with its `<label>` via `htmlFor`/`id` (`Contact.tsx`) — a visual label alone
leaves screen readers announcing "edit text, blank". The audit fails if any
`#contact-*` field has no label, or if an `img` is missing `alt`.

---

## Contacts

| Role | Email |
|------|-------|
| General | ecadel@ecadelgroup.com |
| Website | [ecadelgroup.com](https://ecadelgroup.com) |
| Headquarters | Kampala, Uganda |

---

*Built and maintained by ECADEL GROUP LIMITED.*  
*Company Profile: `docs/ecadel_group_profile.html` (v1.2)*
