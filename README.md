# Summer Activities Gstaad — Astro

Premium static site for **Swiss Ski School Rougemont / Summer Activities Gstaad**.

Built with Astro 5 + Tailwind. Static-site generated — every route produces real HTML, fully crawlable by Google, Bing and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended).

## What's inside

- **16 routes** pre-rendered as static HTML: home, activities list, 12 activity detail pages, who-we-are, contact.
- **Premium design**: Playfair Display + Inter, ivory / forest green / brass palette, editorial hero per page, asymmetric gallery, practical info strip, FAQ with structured data, reviews block.
- **Complete SEO**:
  - Per-page `<title>`, meta description, canonical, Open Graph, Twitter cards.
  - `LocalBusiness` (SportsActivityLocation) JSON-LD on every page with NAP, geo, opening hours, `sameAs`.
  - `TouristAttraction` + `Offer` JSON-LD on each activity page with price, duration, audience.
  - `FAQPage` JSON-LD on each activity page (5 Q&A per activity).
  - `BreadcrumbList` JSON-LD on each activity page.
  - `ItemList` JSON-LD on the activities index.
  - `AboutPage`, `ContactPage` JSON-LD where relevant.
  - Auto-generated `sitemap-index.xml` + `sitemap-0.xml`.
  - `robots.txt` with explicit allows for AI crawlers.
  - `llms.txt` at the root for LLM discovery.
  - All images with descriptive `alt` text.
  - H1 / H2 hierarchy respected, one H1 per page, with the primary keyword.
  - Internal linking via "You might also like".

## Quick start

```bash
npm install
npm run dev
```

Dev server on http://localhost:4321.

## Build for production

```bash
npm run build
```

Output is in `dist/` — a folder of static HTML / CSS / JS you can deploy anywhere (Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3+CloudFront, a simple nginx, …).

## Deploy options

### Option A — Netlify Drop (fastest, 10 seconds, no account required)

1. `npm install && npm run build`
2. Open [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist/` folder into the browser window.
4. Site is live at a random `*.netlify.app` URL.
5. In Netlify dashboard → Domain settings, plug in your own domain.

### Option B — GitHub + Netlify (recommended, auto-deploy on every commit)

1. Push this project to a new GitHub repo.
2. On Netlify, click "Add new site → Import from Git" and pick the repo.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add your custom domain in Domain settings.

### Option C — GitHub + Vercel

Same flow as Netlify — Vercel auto-detects Astro.

## Before the first production build

Edit `astro.config.mjs` and set `site:` to your real production URL:

```js
site: 'https://summer-activities-gstaad.ch',
```

This URL is used for the sitemap, canonical links, Open Graph and all JSON-LD `url` fields. It must match the domain you deploy to for SEO to work correctly.

## Post-launch SEO checklist

Things to do outside the code once live:

- Submit the domain to [Google Search Console](https://search.google.com/search-console). Submit `sitemap-index.xml`.
- Submit to [Bing Webmaster Tools](https://www.bing.com/webmasters).
- Update the Google Business Profile for **Swiss Ski School Rougemont** with the new website URL and a summer services description.
- Add the new site URL to Instagram (`@skischool_rougemont`) and Facebook bios.
- Request listings on Gstaad Saanen Tourismus, MySwitzerland.com, and the Rougemont commune site (strong local backlinks).
- After a few weeks: run [PageSpeed Insights](https://pagespeed.web.dev) and fix any issues flagged.

## Content structure

All editable content lives in two files:

- `src/data/site.ts` — global site config (name, NAP, social, nav).
- `src/data/activities.ts` — the 12 activities: title, category, price, duration, hero image, gallery, description, FAQs.

To edit copy, edit the relevant text in these two files and rebuild. No template changes needed.

## Tech stack

- Astro 5 (static output)
- Tailwind CSS 3 (utility styling, custom palette)
- `@fontsource-variable` for Playfair Display + Inter
- `@astrojs/sitemap` for sitemap generation
- TypeScript strict mode

## Dependencies

See `package.json`. Zero client-side JavaScript is shipped by default — the site is pure HTML/CSS/SVG.
