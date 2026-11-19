# Slot Reviews

Independent slot database and game-research publication. The primary focus is real game titles, provider-published game data, RTP references, mechanics and transparent source records. Casino operators, licences, terms and local market research remain a supporting section rather than the main product.

## Product structure

- Slot database: 22 source-led game profiles across seven studios, with bilingual EN/DE catalogue and game detail pages.
- Game mechanics: 23 bilingual guides explaining game rules, feature terminology and what readers should verify in a paytable or information panel.
- Provider profiles: a scoped index of the seven studios represented in the catalogue. These are selected game profiles, not claims of a complete provider portfolio.
- Slot review methodology: separates provider-published information, operator-displayed game configurations and hands-on usability checks. RTP, hit frequency, volatility, maximum win, observed wins and max exposure are treated as different data points.
- Casino reviews: supporting profiles for brands and websites, with exact operator, licence, source links and review status.
- Comparison: side-by-side comparison of casino websites and review evidence.
- Guides: practical explanations about operator identity, licences, bonus terms, withdrawals and game mathematics.
- Market Explorers: dated, source-linked comparisons of exact domains and regulator-recorded activities for Germany (GGL) and Great Britain (UKGC). Both markets use a shared schema and bilingual rendering; see `docs/market-data-policy.md`.
- Language editions are separate editorial publications, not country landing pages. English remains at the existing root URLs; the authored German edition lives under `/de/`. Spanish (`/es/`) and French (`/fr/`) are planned and must not be exposed as published until their content is translated and reviewed.
- Each published translation has its own canonical URL and reciprocal `hreflang` metadata. The language switcher is only enabled for editions and pages that actually exist.
- Casino operator, regulator, licensing, availability and safer-play details remain market-specific within each language edition. Translation does not imply local authorisation or availability.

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
npm ci
npm run dev
npm run check
npm run build
npm run test:slots
```

Use `npm ci` for clean, reproducible installs. When changing dependencies, update both `package.json` and `package-lock.json` and commit them together.

## Deployment

Cloudflare Workers Builds:
- Build command: `npm run build`
- Production deploy command: `npx wrangler deploy`
- Preview command for non-production branches: `npx wrangler preview`
- Root directory: `/`

The custom domain remains attached to the approved production environment only. Review branch previews before merging or changing production routing.

## Homepage photography

The homepage uses individually selected high-resolution photographs from Pexels, rather than generated contact-sheet crops or low-resolution thumbnails.

| Placement | Photograph | Contributor | Original dimensions |
| --- | --- | --- | --- |
| Hero / roulette atmosphere | [Luxury casino interior with roulette table](https://www.pexels.com/photo/a-roulette-table-inside-a-casino-7594128/) | Pavel Danilyuk | 4895 × 3268 |
| Slots | [Slot machines in a dimly lit casino](https://www.pexels.com/photo/slot-machines-3021120/) | Darya Sannikova | 3028 × 2007 |
| Live casino | [Croupier hands dealing at a blackjack table](https://www.pexels.com/photo/close-up-of-blackjack-table-and-croupier-hands-6664144/) | Anna Shvets | 6133 × 4089 |
| Sportsbook | [Illuminated football stadium at night](https://www.pexels.com/photo/illuminated-soccer-stadium-at-night-28827841/) | Siarhei Nester | 6016 × 4016 |
| Crash / arcade | [Neon-lit gaming room](https://www.pexels.com/photo/neon-signages-inside-a-computer-gaming-shop-9072202/) | Yan Krukau | 5890 × 3927 |

Pexels states that its photos may be used in commercial projects under the Pexels License. Attribution is not required, but source and contributor details are retained here. Visible trademarks, logos, recognizable people, and other third-party rights are not automatically covered by the photo license; images should not imply endorsement by depicted people or brands. See the [Pexels commercial-use guidance](https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project) and [Pexels license terms](https://www.pexels.com/terms-of-service/).
