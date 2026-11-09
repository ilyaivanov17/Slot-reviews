# Slot Reviews

International editorial publication reviewing online casino websites, operating companies, product terms and player-facing features.

## Product structure

- Casino reviews: one profile per brand / website, with exact operator, source links and review status.
- Comparison: side-by-side comparison of casino websites and review evidence.
- Guides: practical explanations about operator identity, licences, bonus terms and withdrawals.
- Methodology: transparent review criteria, testing requirements and commercial disclosure.
- Language editions are separate editorial translations, not country landing pages. English is the initial edition; German, Spanish, French and Russian are planned.
- Country-specific availability and legal restrictions are checked within each casino profile. They do not define the site's main navigation or content architecture.

## Editorial rules

- Never describe one licence as global permission.
- Never imply a brand is available worldwide.
- Distinguish operator claims, regulator-verified facts and hands-on testing.
- Do not publish ratings, bonuses, payout speeds, user testimonials or test claims without evidence.
- A product score is withheld until adequate testing is complete. Location / legal eligibility is a separate check, not a score.
- Disclose affiliate relationships next to relevant commercial links.

## Stack

- Astro 7.4.7
- TypeScript 5.9.3
- GSAP 3.15.1
- Wrangler 4.158.0
- Node.js 22.23.4 or newer
- Cloudflare Workers Static Assets

## Development

```sh
npm install
npm run dev
npm run check
npm run build
```

## Deployment

Cloudflare Workers Builds:
- Build command: `npm run build`
- Production deploy command: `npx wrangler deploy`
- Preview command for non-production branches: `npx wrangler preview`
- Root directory: `/`

The custom domain remains attached to the approved production environment only. Review branch previews before merging or changing production routing.
