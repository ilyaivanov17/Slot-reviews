# Quality checks

Run the complete local quality suite from the repository root:

```bash
npm install
npx playwright install chromium
npm test
```

`npm test` runs, in order:

1. `astro check` for Astro/TypeScript diagnostics.
2. A full production build and sitemap generation.
3. A PostCSS parse audit of every generated stylesheet and inline style block.
4. Chromium browser checks against every generated HTML route on desktop and mobile.
5. Homepage roulette regressions in English and German: 37 distinct numbered pockets, zero pocket, responsive sizing, correct demo destination, reduced-motion rendering, pause/resume and keyboard focus.
6. Site-wide smoke checks for HTTP failures, page errors, duplicate IDs, missing image alt attributes, unnamed buttons, horizontal overflow and broken internal page routes.

Useful focused commands:

```bash
npm run check
npm run build
npm run test:css
npm run test:site
npm run test:site -- --grep "roulette"
npm run test:site -- --headed
```

GitHub Actions runs the same checks for every pull request, on pushes to the main/fix/content/feature branches, once daily at 04:17 UTC, and on manual `workflow_dispatch` from the Actions tab. A failed check should be treated as a release blocker; review the failed route and fix the root cause rather than weakening the assertion. The browser suite uses Chromium and checks structural/responsive regressions; it does not guarantee that every visual design issue is detectable automatically, so review the saved failure screenshots and Preview before merging.
