# Slot Reviews

International editorial casino research portal. Built with Astro 7, TypeScript and GSAP, deployed as static assets on Cloudflare Workers.

## Stack
- Astro 7.4.7 / TypeScript
- GSAP 3.15.1 + ScrollTrigger for restrained motion
- Static HTML generation
- Cloudflare Workers Static Assets
- Node.js 22.23.4 or newer

## Development
```sh
npm install
npm run dev
npm run check
npm run build
npm run preview
```

## Deployment
Cloudflare Workers Builds:
- Build command: `npm run build`
- Production deploy command: `npx wrangler deploy`
- Preview command for non-production branches: `npx wrangler preview`
- Root directory: `/`

The primary domain is configured as `https://slot-reviews.com`. Do not attach or switch the production custom domain until the redesigned preview is reviewed and approved.

## Editorial policy
- Never invent casino ratings, bonuses, licences, authors, testimonials or player statistics.
- Check material claims against primary sources wherever possible.
- Distinguish published operator terms from directly observed product experience.
- Keep commercial arrangements separate from editorial conclusions.
- Disclose affiliate relationships near relevant commercial links.
- Country-level research requires its own local legal, operator-availability, partner, language and source checks.
- Do not publish placeholder market pages or submit unready routes to the sitemap.
- Complete and review the privacy notice before enabling optional analytics or data collection.

## Design system
The first redesign direction is cinematic editorial: midnight navy, acid-lime accents, ultraviolet light, dimensional CSS/SVG compositions, expressive typography and motion that respects reduced-motion preferences.
