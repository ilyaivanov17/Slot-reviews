import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(repoRoot, 'dist');

function collectRoutes(directory, relative = '') {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    const childPath = relative ? `${relative}/${entry.name}` : entry.name;

    if (entry.isDirectory()) return collectRoutes(fullPath, childPath);
    if (!entry.isFile() || !entry.name.endsWith('.html') || entry.name === '404.html') return [];

    const withoutIndex = childPath.replace(/index\.html$/i, '');
    const route = `/${withoutIndex.replace(/\.html$/i, '')}`;
    return [route.endsWith('/') || route === '/' ? route : `${route}/`];
  });
}

const routes = [...new Set(collectRoutes(distRoot))].sort();
const routeSet = new Set(routes);

function normalizedInternalRoute(href, origin) {
  if (!href || href.startsWith('#') || /^(mailto:|tel:|javascript:|data:)/i.test(href)) return null;
  let url;
  try { url = new URL(href, origin); } catch { return null; }
  if (url.origin !== origin) return null;
  if (url.pathname.includes('.')) return null; // Assets such as SVG, images, PDFs and downloads.
  return url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
}

test.describe('Every generated page: structure, runtime and responsive layout', () => {
  for (const route of routes) {
    test(`desktop smoke test: ${route}`, async ({ page, baseURL }) => {
      const pageErrors = [];
      const failedFirstPartyResponses = [];
      page.on('pageerror', (error) => pageErrors.push(error.message));
      page.on('response', (response) => {
        if (response.url().startsWith(baseURL) && response.status() >= 400) {
          failedFirstPartyResponses.push(`${response.status()} ${response.url()}`);
        }
      });

      const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), `HTTP status for ${route}`).toBe(200);
      await expect(page.locator('body')).toBeVisible();

      const documentHealth = await page.evaluate(() => {
        const h1 = document.querySelector('h1');
        const title = document.title.trim();
        const lang = document.documentElement.lang;
        const duplicateIds = [...document.querySelectorAll('[id]')]
          .map((element) => element.id)
          .filter((id, index, ids) => ids.indexOf(id) !== index);
        const imagesWithoutAlt = [...document.images]
          .filter((image) => !image.hasAttribute('alt'))
          .map((image) => image.currentSrc || image.src);
        const unnamedButtons = [...document.querySelectorAll('button')]
          .filter((button) => !((button.getAttribute('aria-label') || button.innerText || button.title).trim()))
          .map((button) => button.outerHTML.slice(0, 180));
        return {
          title,
          lang,
          hasH1: Boolean(h1 && h1.textContent.trim()),
          duplicateIds,
          imagesWithoutAlt,
          unnamedButtons,
          scrollWidth: document.documentElement.scrollWidth,
          viewportWidth: window.innerWidth
        };
      });

      expect(documentHealth.title, `Page title for ${route}`).not.toBe('');
      expect(['en', 'de']).toContain(documentHealth.lang);
      expect(documentHealth.hasH1, `Main heading for ${route}`).toBe(true);
      expect(documentHealth.duplicateIds, `Duplicate IDs for ${route}`).toEqual([]);
      expect(documentHealth.imagesWithoutAlt, `Images without alt for ${route}`).toEqual([]);
      expect(documentHealth.unnamedButtons, `Buttons without accessible names for ${route}`).toEqual([]);
      expect(documentHealth.scrollWidth, `Horizontal overflow for ${route}`).toBeLessThanOrEqual(documentHealth.viewportWidth + 1);
      expect(failedFirstPartyResponses, `Failed first-party resources for ${route}`).toEqual([]);
      expect(pageErrors, `JavaScript runtime errors for ${route}`).toEqual([]);
    });

    test(`mobile layout test: ${route}`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      const pageErrors = [];
      page.on('pageerror', (error) => pageErrors.push(error.message));
      const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), `HTTP status for mobile ${route}`).toBe(200);

      const layout = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        viewportWidth: window.innerWidth,
        bodyWidth: document.body.scrollWidth
      }));
      expect(layout.scrollWidth, `Document overflow on mobile: ${route}`).toBeLessThanOrEqual(layout.viewportWidth + 1);
      expect(layout.bodyWidth, `Body overflow on mobile: ${route}`).toBeLessThanOrEqual(layout.viewportWidth + 1);
      expect(pageErrors, `JavaScript runtime errors on mobile: ${route}`).toEqual([]);
    });
  }
});


test.describe('Public privacy notices', () => {
  const privacyPages = [
    { route: '/privacy/', forbidden: /preliminary draft|not a final legal notice|draft notice|not ready for publication/i },
    { route: '/de/privacy/', forbidden: /vorläufiger entwurf|keine finale datenschutzerklärung|noch nicht veröffentlichungsreif/i }
  ];

  for (const item of privacyPages) {
    test(`${item.route} presents visitor-facing privacy information`, async ({ page }) => {
      const response = await page.goto(item.route, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toBeVisible();
      const bodyText = await page.locator('main').innerText();
      expect(bodyText).not.toMatch(item.forbidden);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,nofollow');
      await expect(page.locator('a[href="mailto:info@slot-reviews.com"]').first()).toBeVisible();
    });
  }
});

test.describe('Homepage roulette regression checks', () => {
  for (const locale of ['en', 'de']) {
    const route = locale === 'de' ? '/de/' : '/';
    const expectedDemo = locale === 'de' ? '/de/roulette/' : '/roulette/';

    test(`${locale.toUpperCase()} roulette shows all 37 numbered pockets on desktop and mobile`, async ({ page }) => {
      for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
        await page.setViewportSize(viewport);
        await page.goto(route, { waitUntil: 'domcontentloaded' });
        const wheel = page.locator('.home-roulette-3d');
        await expect(wheel).toBeVisible();
        await expect(wheel.locator('[data-roulette-pocket]')).toHaveCount(37);
        await expect(wheel.locator('[data-roulette-pocket="0"]')).toHaveCount(1);
        await expect(wheel.locator('[data-roulette-pointer="zero"]')).toHaveCount(1);
        const displayedOrder = await wheel.locator('[data-roulette-pocket]').evaluateAll((elements) =>
          elements.map((element) => Number(element.getAttribute('data-roulette-pocket')))
        );
        expect(displayedOrder).toEqual([0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26]);
        await expect(wheel.locator('[data-roulette-ball="true"]')).toHaveCount(1);
        await expect(page.locator('.home-roulette-demo-link')).toHaveAttribute('href', expectedDemo);

        await page.waitForFunction(() => {
          const element = document.querySelector('.home-roulette-3d');
          return element?.dataset.sceneReady === 'ready' || element?.dataset.sceneReady === 'fallback';
        }, undefined, { timeout: 8_000 });

        const state = await wheel.evaluate((element) => {
          const svg = element.querySelector('.home-roulette-static');
          const canvas = element.querySelector('.home-roulette-canvas');
          return {
            mode: element.dataset.rouletteMode,
            legacyClassPresent: element.classList.contains('home-roulette'),
            wheelTransform: getComputedStyle(element).transform,
            beforeDisplay: getComputedStyle(element, '::before').display,
            afterDisplay: getComputedStyle(element, '::after').display,
            canvasBackground: canvas ? getComputedStyle(canvas).backgroundColor : 'missing',
            canvasTransform: canvas ? getComputedStyle(canvas).transform : 'missing',
            canvasOpacity: canvas ? getComputedStyle(canvas).opacity : 'missing',
            canvasWidth: canvas?.width ?? 0,
            canvasHeight: canvas?.height ?? 0,
            staticTransform: svg ? getComputedStyle(svg).transform : 'missing',
            loadingDisplay: getComputedStyle(element.querySelector('.home-roulette-loading')).display,
            pointerAlignment: element.dataset.pointerAlignment || '',
            pointerStyle: element.dataset.pointerStyle || '',
            motion: element.dataset.motionState,
            svgDisplay: svg ? getComputedStyle(svg).display : 'missing',
            canvasDisplay: canvas ? getComputedStyle(canvas).display : 'missing',
            width: element.getBoundingClientRect().width,
            height: element.getBoundingClientRect().height
          };
        });
        expect(['3d', 'static']).toContain(state.mode);
        expect(state.legacyClassPresent).toBe(false);
        expect(state.wheelTransform).toBe('none');
        expect(state.beforeDisplay).toBe('none');
        expect(state.afterDisplay).toBe('none');
        expect(state.canvasBackground).toBe('rgba(0, 0, 0, 0)');
        expect(state.canvasTransform).toBe('none');
        expect(state.canvasOpacity).toBe('1');
        if (state.mode === '3d') {
          expect(state.canvasWidth).toBeGreaterThan(0);
          expect(state.canvasHeight).toBeGreaterThan(0);
        }
        expect(state.width).toBeGreaterThan(240);
        expect(state.height).toBeGreaterThan(240);
        if (state.mode === 'static') {
          expect(state.svgDisplay).not.toBe('none');
          expect(state.staticTransform).not.toBe('none');
          expect(state.canvasDisplay).toBe('none');
          expect(state.loadingDisplay).toBe('none');
        }
        if (state.mode === '3d') {
          expect(state.svgDisplay).toBe('none');
          expect(state.canvasDisplay).not.toBe('none');
          expect(state.pointerAlignment).toBe('zero');
          expect(state.pointerStyle).toBe('mounted-flipper');
          expect(state.loadingDisplay).toBe('none');
        }

        if (viewport.width > 760 && state.mode === '3d') {
          const pause = page.locator('.home-roulette-motion-toggle');
          await expect(pause).toBeVisible();
          await pause.click();
          await expect(wheel).toHaveAttribute('data-motion-state', 'paused');
          await pause.click();
          await expect(wheel).toHaveAttribute('data-motion-state', 'running');
        }
      }
    });

    test(`${locale.toUpperCase()} roulette remains a full wheel with reduced motion enabled`, async ({ browser }) => {
      const context = await browser.newContext({
        viewport: { width: 1280, height: 900 },
        reducedMotion: 'reduce'
      });
      const page = await context.newPage();
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      const wheel = page.locator('.home-roulette-3d');
      await expect(wheel).toBeVisible();
      await expect(wheel.locator('[data-roulette-pocket]')).toHaveCount(37);
      const displayedOrder = await wheel.locator('[data-roulette-pocket]').evaluateAll((elements) =>
        elements.map((element) => Number(element.getAttribute('data-roulette-pocket')))
      );
      expect(displayedOrder).toEqual([0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26]);
      await page.waitForFunction(() => {
        const element = document.querySelector('.home-roulette-3d');
        return element?.dataset.sceneReady === 'ready' || element?.dataset.sceneReady === 'fallback';
      }, undefined, { timeout: 8_000 });
      const state = await wheel.evaluate((element) => ({
        mode: element.dataset.rouletteMode,
        motion: element.dataset.motionState,
        svgDisplay: getComputedStyle(element.querySelector('.home-roulette-static')).display,
        canvasDisplay: getComputedStyle(element.querySelector('.home-roulette-canvas')).display
      }));
      expect(['3d', 'static']).toContain(state.mode);
      expect(state.mode === 'static' ? state.svgDisplay !== 'none' : state.motion === 'reduced').toBe(true);
      await context.close();
    });

    test(`${locale.toUpperCase()} roulette link is keyboard focusable`, async ({ page }) => {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      const link = page.locator('.home-roulette-demo-link');
      await page.locator('body').click({ position: { x: 2, y: 2 } });
      const focusableCount = await page.locator('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])').count();
      let reachedByKeyboard = false;
      for (let index = 0; index < focusableCount + 3; index += 1) {
        await page.keyboard.press('Tab');
        if (await link.evaluate((element) => element === document.activeElement)) {
          reachedByKeyboard = true;
          break;
        }
      }
      expect(reachedByKeyboard).toBe(true);
      await expect(link).toBeFocused();
      await expect(link).toHaveAttribute('href', expectedDemo);
      const outline = await link.evaluate((element) => getComputedStyle(element).outlineStyle);
      expect(outline).toBe('solid');
    });
  }
});




test('German homepage uses the same single roulette hero layout as English', async ({ page }) => {
  await page.goto('/de/', { waitUntil: 'domcontentloaded' });

  await expect(page.locator('.review-hero-visual.home-hero-art')).toHaveCount(1);
  await expect(page.locator('.review-casino-stage.home-hero-art')).toHaveCount(0);
  await expect(page.locator('.home-review-card')).toHaveCount(1);
  await expect(page.locator('.review-roulette-callout')).toHaveCount(0);
  await expect(page.locator('.home-roulette-demo-link')).toHaveAttribute('href', '/de/roulette/');
});

test('Homepage does not flash the flat SVG roulette while Three.js is loading', async ({ page }) => {
  await page.addInitScript(() => {
    // Hold the lazy scene in its loading state so the first paint can be inspected.
    window.IntersectionObserver = class {
      observe() {}
      disconnect() {}
      unobserve() {}
      takeRecords() { return []; }
    };
  });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const wheel = page.locator('.home-roulette-3d');
  await expect(wheel).toHaveAttribute('data-roulette-mode', 'loading');
  await expect(wheel.locator('.home-roulette-static')).toBeHidden();
  await expect(wheel.locator('.home-roulette-loading')).toBeVisible();
});

test.describe('Homepage must not inject floating media popups', () => {
  for (const route of ['/', '/de/']) {
    test(`no embedded video or iframe on ${route}`, async ({ page }) => {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('iframe, video, audio')).toHaveCount(0);
      const fixedMedia = await page.locator('iframe, video, audio, [data-floating-video], [data-picture-in-picture]')
        .evaluateAll((elements) => elements.filter((element) => {
          const style = getComputedStyle(element);
          return style.position === 'fixed' && style.display !== 'none' && style.visibility !== 'hidden';
        }).length);
      expect(fixedMedia).toBe(0);
    });
  }
});

test('All internal page links point to a generated page', async ({ page, baseURL }) => {
  test.setTimeout(120_000);
  const missing = new Set();
  for (const route of routes) {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    const hrefs = await page.locator('a[href]').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    for (const href of hrefs) {
      const target = normalizedInternalRoute(href, baseURL);
      if (target && !routeSet.has(target)) missing.add(`${route} -> ${target}`);
    }
  }
  expect([...missing].sort()).toEqual([]);
});


test.describe('Searchable bilingual glossary', () => {
  const glossaryPages = [
    { route: '/glossary/', query: 'wagering', expectedVisible: 'wagering-requirement', expectedHidden: 'return-to-player', canonical: 'https://slot-reviews.com/glossary/' },
    { route: '/de/glossary/', query: 'Umsatz', expectedVisible: 'wagering-requirement', expectedHidden: 'return-to-player', canonical: 'https://slot-reviews.com/de/glossary/' }
  ];

  for (const item of glossaryPages) {
    test(`${item.route} renders an indexable glossary with working search`, async ({ page }) => {
      const response = await page.goto(item.route, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', item.canonical);
      await expect(page.locator('[data-glossary-term]')).toHaveCount(22);

      const termSet = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
        scripts.map((script) => {
          try { return JSON.parse(script.textContent || 'null'); } catch { return null; }
        }).find((entry) => entry?.['@type'] === 'DefinedTermSet')
      );
      expect(termSet?.hasDefinedTerm).toHaveLength(22);

      await page.locator('#glossary-search').fill(item.query);
      await expect(page.locator(`#${item.expectedVisible}`)).toBeVisible();
      await expect(page.locator(`#${item.expectedHidden}`)).toBeHidden();

      await page.locator('#glossary-search').fill('no-matching-glossary-term');
      await expect(page.locator('#glossary-empty')).toBeVisible();
    });
  }
});


test.describe('Source-led bilingual company directory', () => {
  const companyPages = [
    { route: '/companies/', query: '888 UK Limited', expectedVisible: 'company-888-uk', expectedHidden: 'company-stake-medium-rare', canonical: 'https://slot-reviews.com/companies/' },
    { route: '/de/companies/', query: '888 UK Limited', expectedVisible: 'company-888-uk', expectedHidden: 'company-stake-medium-rare', canonical: 'https://slot-reviews.com/de/companies/' }
  ];

  for (const item of companyPages) {
    test(`${item.route} renders source-linked company records and working search`, async ({ page }) => {
      const response = await page.goto(item.route, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', item.canonical);
      await expect(page.locator('[data-company-card]')).toHaveCount(15);
      await expect(page.locator('.company-sources summary').first()).toBeVisible();

      const directory = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
        scripts.map((script) => {
          try { return JSON.parse(script.textContent || 'null'); } catch { return null; }
        }).find((entry) => entry?.['@type'] === 'CollectionPage')
      );
      expect(directory?.mainEntity?.numberOfItems).toBe(15);
      expect(directory?.mainEntity?.itemListElement).toHaveLength(15);

      await page.locator('#company-search').fill(item.query);
      await expect(page.locator(`#${item.expectedVisible}`)).toBeVisible();
      await expect(page.locator(`#${item.expectedHidden}`)).toBeHidden();

      await page.locator('#company-search').fill('no-matching-company-record');
      await expect(page.locator('#company-empty')).toBeVisible();
    });
  }
});


test.describe('Bilingual Regulatory Watch evidence database', () => {
  const watchPages = [
    { route: '/regulatory-watch/', query: 'OGL/2024/1451/0918', canonical: 'https://slot-reviews.com/regulatory-watch/', count: '18 of 18 records shown', followUpCount: '5 of 18 records shown', currentLabel: 'Within the 30-day review window', dueLabel: 'Editorial recheck due', daysLeft: '24 days left' },
    { route: '/de/regulatory-watch/', query: 'OGL/2024/1451/0918', canonical: 'https://slot-reviews.com/de/regulatory-watch/', count: '18 von 18 Datensätzen angezeigt', followUpCount: '5 von 18 Datensätzen angezeigt', currentLabel: 'Innerhalb des 30-Tage-Prüfzeitraums', dueLabel: 'Redaktionelle Nachprüfung fällig', daysLeft: 'noch 24 Tage' }
  ];

  for (const item of watchPages) {
    test(`${item.route} renders all source records and the search/filter controls work`, async ({ page }) => {
      await page.clock.install({ time: new Date('2026-11-16T12:00:00Z') });
      const response = await page.goto(item.route, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', item.canonical);
      await expect(page.locator('[data-watch-record]')).toHaveCount(18);
      await expect(page.locator('#watch-count')).toHaveText(item.count);
      await expect(page.locator('.watch-follow-card')).toHaveCount(5);

      await expect(page.locator('.watch-review-deadline')).toHaveCount(18);
      // Twelve records checked on 10 November are due on 10 December; six records checked on 17–18 November remain current.
      await expect(page.locator('#watch-888-ukgc-39028 .watch-review-deadline')).toContainText(item.currentLabel);
      await expect(page.locator('#watch-888-ukgc-39028 .watch-review-deadline')).toContainText(item.daysLeft);
      await expect(page.locator('#watch-freshness')).toBeVisible();

      await page.locator('#watch-freshness').selectOption('current');
      await expect(page.locator('[data-watch-record]:visible')).toHaveCount(18);

      await page.clock.fastForward(24 * 24 * 60 * 60 * 1000);
      await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
      await expect(page.locator('#watch-888-ukgc-39028 .watch-review-deadline')).toContainText(item.dueLabel);
      await expect(page.locator('#watch-ukgc-stars-interactive-39108 .watch-review-deadline')).toContainText(item.currentLabel);

      await page.locator('#watch-freshness').selectOption('due');
      await expect(page.locator('[data-watch-record]:visible')).toHaveCount(12);
      await page.locator('#watch-freshness').selectOption('current');
      await expect(page.locator('[data-watch-record]:visible')).toHaveCount(6);
      await page.locator('#watch-freshness').selectOption('due');

      const directory = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
        scripts.map((script) => {
          try { return JSON.parse(script.textContent || 'null'); } catch { return null; }
        }).find((entry) => entry?.['@type'] === 'CollectionPage')
      );
      expect(directory?.mainEntity?.numberOfItems).toBe(18);
      expect(directory?.mainEntity?.itemListElement).toHaveLength(18);

      await page.locator('#watch-search').fill(item.query);
      await expect(page.locator('[data-watch-record]:visible')).toHaveCount(1);
      await expect(page.locator('#watch-count')).toContainText('1');

      await page.locator('#watch-search').fill('');
      await page.locator('#watch-freshness').selectOption('all');
      await page.locator('#watch-state').selectOption('follow-up');
      await expect(page.locator('[data-watch-record]:visible')).toHaveCount(5);
      await expect(page.locator('#watch-count')).toHaveText(item.followUpCount);

      await page.locator('#watch-reset').click();
      await expect(page.locator('[data-watch-record]:visible')).toHaveCount(18);
      await expect(page.locator('#watch-count')).toHaveText(item.count);
    });
  }
});


test.describe('Source-led bilingual regulator and licence directory', () => {
  const regulatorPages = [
    { route: '/regulators/', query: 'OGL/2024/1451/0918', expectedVisible: 'licence-stake-cga-1451', expectedHidden: 'licence-888-ukgc-39028', canonical: 'https://slot-reviews.com/regulators/' },
    { route: '/de/regulators/', query: 'OGL/2024/1451/0918', expectedVisible: 'licence-stake-cga-1451', expectedHidden: 'licence-888-ukgc-39028', canonical: 'https://slot-reviews.com/de/regulators/' }
  ];

  for (const item of regulatorPages) {
    test(`${item.route} renders source-linked regulator records and working search`, async ({ page }) => {
      const response = await page.goto(item.route, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', item.canonical);
      await expect(page.locator('[data-regulator-record]')).toHaveCount(18);
      await expect(page.locator('[data-regulator-group]')).toHaveCount(6);
      await expect(page.locator('.regulator-record-sources summary').first()).toBeVisible();

      const directory = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
        scripts.map((script) => {
          try { return JSON.parse(script.textContent || 'null'); } catch { return null; }
        }).find((entry) => entry?.['@type'] === 'CollectionPage')
      );
      expect(directory?.mainEntity?.numberOfItems).toBe(18);
      expect(directory?.mainEntity?.itemListElement).toHaveLength(18);

      await page.locator('#regulator-search').fill(item.query);
      await expect(page.locator(`#${item.expectedVisible}`)).toBeVisible();
      await expect(page.locator(`#${item.expectedHidden}`)).toBeHidden();

      await page.locator('#regulator-search').fill('no-matching-regulator-record');
      await expect(page.locator('#regulator-empty')).toBeVisible();
    });
  }
});


test.describe('Bilingual FAQ and legacy author redirects', () => {
  const faqPages = [
    { route: '/faq/', canonical: 'https://slot-reviews.com/faq/', language: 'en', paired: 'https://slot-reviews.com/de/faq/' },
    { route: '/de/faq/', canonical: 'https://slot-reviews.com/de/faq/', language: 'de', paired: 'https://slot-reviews.com/faq/' }
  ];

  for (const item of faqPages) {
    test(`${item.route} renders the localized FAQ and canonical metadata`, async ({ page }) => {
      const response = await page.goto(item.route, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', item.canonical);
      await expect(page.locator('html')).toHaveAttribute('lang', item.language);
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
      await expect(page.locator('[data-faq-item]')).toHaveCount(12);
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
        'href', 'https://slot-reviews.com/faq/'
      );
      const visibleQuestions = await page.locator('[data-faq-item] summary').allInnerTexts();
      expect(visibleQuestions).toHaveLength(12);
      expect(visibleQuestions.every((question) => question.trim().length > 0)).toBe(true);
    });
  }

  test('legacy author URLs permanently redirect to the matching editorial standards page', async ({ request }) => {
    const redirects = [
      ['/authors/', '/editorial-standards/'],
      ['/authors', '/editorial-standards/'],
      ['/de/authors/', '/de/editorial-standards/'],
      ['/de/authors', '/de/editorial-standards/']
    ];
    for (const [source, destination] of redirects) {
      const response = await request.get(source, { maxRedirects: 0 });
      expect(response.status(), source).toBe(301);
      expect(response.headers().location, source).toBe(destination);
    }
  });
});

test.describe('Casino regulator evidence attribution — Ireland and Gibraltar', () => {
  const evidencePages = [
    {
      route: '/casinos/888casino/',
      required: ['888 Eire Limited', '126470', 'GRAI-1090-RB-26-0001', 'Virtual Global Digital Services Limited', 'RGL 112'],
      forbidden: []
    },
    {
      route: '/de/casinos/888casino/',
      required: ['888 Eire Limited', 'GRAI-1090-RB-26-0001', 'Virtual Global Digital Services Limited', 'RGL 112'],
      forbidden: []
    },
    {
      route: '/casinos/unibet/',
      required: ['GRAI-0890-RB-26-0001', '1013174', 'Remote Betting', 'unibet.co.uk'],
      forbidden: ['[xxx]']
    },
    {
      route: '/de/casinos/unibet/',
      required: ['GRAI-0890-RB-26-0001', '1013174', 'Remote Betting', 'unibet.co.uk'],
      forbidden: ['[xxx]']
    },
    {
      route: '/casinos/grosvenor/',
      required: ['Republic of Ireland', 'Operator-stated permitted jurisdiction', 'RGL 133', 'RGL 134'],
      forbidden: []
    },
    {
      route: '/de/casinos/grosvenor/',
      required: ['Republik Irland', 'Vom Betreiber als zulässige Jurisdiktion genannt', 'RGL 133', 'RGL 134'],
      forbidden: []
    }
  ];

  for (const item of evidencePages) {
    test(`${item.route} preserves entity, regulator and jurisdiction attribution`, async ({ page }) => {
      const response = await page.goto(item.route, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), item.route).toBe(200);
      const pageText = await page.locator('main').innerText();

      for (const phrase of item.required) {
        expect(pageText, `${item.route} should include "${phrase}"`).toContain(phrase);
      }
      for (const phrase of item.forbidden) {
        expect(pageText, `${item.route} should not include "${phrase}"`).not.toContain(phrase);
      }
    });
  }
});


test.describe('Bilingual bonus wagering calculator', () => {
  const calculatorPages = [
    {
      route: '/guides/bonus-terms/',
      bonusId: '#bonus-calc-bonus',
      depositId: '#bonus-calc-deposit',
      multiplierId: '#bonus-calc-multiplier',
      basisId: '#bonus-calc-basis',
      resultId: '#bonus-calc-result',
      explanationId: '#bonus-calc-explanation',
      initialResult: '3,000 units',
      updatedResult: '4,000 units',
      combinedResult: '6,000 units',
      invalidResult: 'Check the values',
      bonusLabel: 'Bonus amount',
      depositLabel: 'Deposit amount',
      multiplierLabel: 'Wagering multiplier',
      basisLabel: 'Requirement applies to'
    },
    {
      route: '/de/guides/bonus-terms/',
      bonusId: '#bonus-calc-de-bonus',
      depositId: '#bonus-calc-de-deposit',
      multiplierId: '#bonus-calc-de-multiplier',
      basisId: '#bonus-calc-de-basis',
      resultId: '#bonus-calc-de-result',
      explanationId: '#bonus-calc-de-explanation',
      initialResult: '3.000 Einheiten',
      updatedResult: '4.000 Einheiten',
      combinedResult: '6.000 Einheiten',
      invalidResult: 'Werte prüfen',
      bonusLabel: 'Bonusbetrag',
      depositLabel: 'Einzahlungsbetrag',
      multiplierLabel: 'Umsatzmultiplikator',
      basisLabel: 'Berechnungsgrundlage'
    }
  ];

  for (const item of calculatorPages) {
    test(`${item.route} has a localized, working wagering calculator`, async ({ page }) => {
      const response = await page.goto(item.route, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), item.route).toBe(200);

      const calculator = page.locator('[data-bonus-calculator]');
      await expect(calculator).toBeVisible();
      await expect(calculator.locator('[aria-live="polite"]')).toBeVisible();
      await expect(calculator.locator(item.resultId)).toHaveText(item.initialResult);
      // Use stable control IDs: the selected <option> text is part of the select's accessible name.
      await expect(calculator.locator(item.bonusId)).toHaveValue('100');
      await expect(calculator.locator(item.depositId)).toHaveValue('100');
      await expect(calculator.locator(item.multiplierId)).toHaveValue('30');
      await expect(calculator.locator(item.basisId)).toHaveValue('bonus');
      await expect(calculator.locator(item.depositId)).toBeDisabled();

      await calculator.locator(item.multiplierId).fill('40');
      await expect(calculator.locator(item.resultId)).toHaveText(item.updatedResult);

      await calculator.locator(item.basisId).selectOption('combined');
      await expect(calculator.locator(item.depositId)).toBeEnabled();
      await calculator.locator(item.depositId).fill('50');
      await expect(calculator.locator(item.resultId)).toHaveText(item.combinedResult);

      await calculator.locator(item.bonusId).fill('-1');
      await expect(calculator.locator(item.resultId)).toHaveText(item.invalidResult);
    });
  }
});


test.describe('Bilingual game contribution calculator', () => {
  const pages = [
    { route: '/guides/bonus-terms/', result: '10 units', changed: '25 units', zero: '0 units', invalid: 'Check the values' },
    { route: '/de/guides/bonus-terms/', result: '10 Einheiten', changed: '25 Einheiten', zero: '0 Einheiten', invalid: 'Werte prüfen' }
  ];

  for (const item of pages) {
    test(`${item.route} explains the effect of a stated contribution rate`, async ({ page }) => {
      const response = await page.goto(item.route, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);

      const calculator = page.locator('[data-contribution-calculator]');
      const amount = calculator.locator('[data-contribution-stake]');
      const rate = calculator.locator('[data-contribution-rate]');
      const result = calculator.locator('[data-contribution-result]');
      const explanation = calculator.locator('[data-contribution-explanation]');

      await expect(calculator).toBeVisible();
      await expect(calculator.locator('[aria-live="polite"]')).toBeVisible();
      await expect(amount).toHaveValue('100');
      await expect(rate).toHaveValue('10');
      await expect(result).toHaveText(item.result);
      await expect(explanation).toBeVisible();

      await amount.fill('250');
      await expect(result).toHaveText(item.changed);

      await rate.fill('0');
      await expect(result).toHaveText(item.zero);

      await rate.fill('-1');
      await expect(result).toHaveText(item.invalid);

      await rate.fill('150');
      await expect(result).toHaveText(item.invalid);
    });
  }
});


test.describe('Bilingual RTP and theoretical house-margin calculator', () => {
  const pages = [
    {
      route: '/guides/rtp-house-edge-volatility/',
      result: '960 units',
      updated: '2,400 units',
      initialMargin: '40 units (4%',
      updatedMargin: '100 units (4%',
      invalid: 'Check the values'
    },
    {
      route: '/de/guides/rtp-house-edge-volatility/',
      result: '960 Einheiten',
      updated: '2.400 Einheiten',
      initialMargin: '40 Einheiten (4 %',
      updatedMargin: '100 Einheiten (4 %',
      invalid: 'Werte prüfen'
    }
  ];

  for (const item of pages) {
    test(`${item.route} calculates theoretical return without implying a session prediction`, async ({ page }) => {
      const response = await page.goto(item.route, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);

      const calculator = page.locator('[data-rtp-calculator]');
      const stakes = calculator.locator('[data-rtp-stakes]');
      const rtp = calculator.locator('[data-rtp-rate]');
      const result = calculator.locator('[data-rtp-return]');
      const explanation = calculator.locator('[data-rtp-explanation]');

      await expect(calculator).toBeVisible();
      await expect(calculator.locator('[aria-live="polite"]')).toBeVisible();
      await expect(stakes).toHaveValue('1000');
      await expect(rtp).toHaveValue('96');
      await expect(result).toHaveText(item.result);
      await expect(explanation).toContainText(item.initialMargin);

      await stakes.fill('2500');
      await expect(result).toHaveText(item.updated);
      await expect(explanation).toContainText(item.updatedMargin);

      await rtp.fill('0');
      await expect(result).toHaveText('0' + (item.route.startsWith('/de/') ? ' Einheiten' : ' units'));

      await rtp.fill('101');
      await expect(result).toHaveText(item.invalid);

      await rtp.fill('96');
      await stakes.fill('-1');
      await expect(result).toHaveText(item.invalid);

      const caution = await calculator.locator('.guide-calculator__note').innerText();
      expect(caution).toMatch(item.route.startsWith('/de/') ? /einzelnes Ergebnis|einzelne/i : /individual result/i);
    });
  }
});
