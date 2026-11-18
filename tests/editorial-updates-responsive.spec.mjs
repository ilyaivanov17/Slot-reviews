import { test, expect } from '@playwright/test';

const editions = [
  { locale: 'en', route: '/editorial-updates/' },
  { locale: 'de', route: '/de/editorial-updates/' }
];

const viewports = [
  { width: 1440, height: 1000, name: 'desktop' },
  { width: 768, height: 1024, name: 'tablet' },
  { width: 390, height: 844, name: 'mobile' },
  { width: 360, height: 800, name: 'small-mobile' }
];

for (const edition of editions) {
  test.describe(`Responsive visual QA — ${edition.locale.toUpperCase()} Editorial Updates`, () => {
    for (const viewport of viewports) {
      test(`${viewport.name} layout at ${viewport.width}px has no clipping or horizontal overflow`, async ({ page }, testInfo) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        const response = await page.goto(edition.route, { waitUntil: 'domcontentloaded' });

        expect(response?.status(), `HTTP status for ${edition.route}`).toBe(200);
        await expect(page.locator('.change-log-page h1')).toBeVisible();
        await expect(page.locator('.change-log-entry')).toHaveCount(5);
        await expect(page.locator('.change-log-correction')).toBeVisible();

        const layout = await page.evaluate(() => {
          const selectors = [
            '.site-header',
            '.header-inner',
            '.primary-nav',
            '.header-actions',
            '.change-log-hero-copy',
            '.change-log-intro',
            '.change-log-stats',
            '.change-log-layout',
            '.change-log-index',
            '.change-log-feed',
            '.change-log-entry',
            '.change-log-correction'
          ];
          const elements = selectors.flatMap((selector) =>
            [...document.querySelectorAll(selector)].map((element) => {
              const rect = element.getBoundingClientRect();
              return {
                selector,
                left: rect.left,
                right: rect.right,
                width: rect.width,
                clientWidth: element.clientWidth,
                scrollWidth: element.scrollWidth
              };
            })
          );
          const changeLayout = document.querySelector('.change-log-layout');
          const index = document.querySelector('.change-log-index');
          const nav = document.querySelector('.change-log-index nav');
          const headerNav = document.querySelector('.primary-nav');
          const menuToggle = document.querySelector('.menu-toggle');
          return {
            viewportWidth: window.innerWidth,
            documentScrollWidth: document.documentElement.scrollWidth,
            bodyScrollWidth: document.body.scrollWidth,
            elements,
            layoutColumns: getComputedStyle(changeLayout).gridTemplateColumns.split(' ').length,
            indexPosition: getComputedStyle(index).position,
            navColumns: getComputedStyle(nav).gridTemplateColumns.split(' ').length,
            headerNavDisplay: getComputedStyle(headerNav).display,
            menuToggleDisplay: getComputedStyle(menuToggle).display,
            sourceLinks: [...document.querySelectorAll('.change-log-source-links a')].map((link) => ({
              text: link.textContent.trim(),
              clientWidth: link.clientWidth,
              scrollWidth: link.scrollWidth
            }))
          };
        });

        if (viewport.width <= 900) {
          expect(layout.headerNavDisplay, 'tablet/mobile header should collapse the full navigation').toBe('none');
          expect(layout.menuToggleDisplay, 'tablet/mobile header should expose the menu toggle').not.toBe('none');
        } else {
          expect(layout.headerNavDisplay, 'desktop header should retain the full navigation').not.toBe('none');
          expect(layout.menuToggleDisplay, 'desktop header should not show the mobile menu toggle').toBe('none');
        }

        expect(layout.documentScrollWidth, 'document must not scroll sideways').toBeLessThanOrEqual(viewport.width + 1);
        expect(layout.bodyScrollWidth, 'body must not scroll sideways').toBeLessThanOrEqual(viewport.width + 1);

        for (const element of layout.elements) {
          expect(element.left, `${element.selector} must not be clipped on the left`).toBeGreaterThanOrEqual(-1);
          expect(element.right, `${element.selector} must fit inside the viewport`).toBeLessThanOrEqual(viewport.width + 1);
          expect(element.scrollWidth, `${element.selector} content must wrap instead of overflowing`).toBeLessThanOrEqual(element.clientWidth + 1);
        }

        for (const link of layout.sourceLinks) {
          expect(link.scrollWidth, `source link should wrap: ${link.text}`).toBeLessThanOrEqual(link.clientWidth + 1);
        }

        if (viewport.width > 800) {
          expect(layout.layoutColumns, 'desktop journal should retain its two-column index/feed layout').toBe(2);
          expect(layout.indexPosition, 'desktop contents index should remain sticky').toBe('sticky');
        } else {
          expect(layout.layoutColumns, 'tablet/mobile journal should stack the index above the feed').toBe(1);
          expect(layout.indexPosition, 'stacked contents index should be in normal document flow').toBe('static');
        }

        if (viewport.width <= 560) {
          expect(layout.navColumns, 'small-screen contents links should stack in one column').toBe(1);
        }

        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({
          path: testInfo.outputPath(`${edition.locale}-${viewport.width}px-full-page.png`),
          fullPage: true,
          animations: 'disabled',
          caret: 'hide'
        });
      });
    }

    test('contents navigation is keyboard reachable and shows a visible focus indicator', async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 1000 });
      await page.goto(edition.route, { waitUntil: 'domcontentloaded' });

      const firstContentsLink = page.locator('.change-log-index nav a').first();
      const focusableCount = await page.locator(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ).count();
      let reachedByKeyboard = false;

      for (let index = 0; index < focusableCount + 2; index += 1) {
        await page.keyboard.press('Tab');
        if (await firstContentsLink.evaluate((element) => element === document.activeElement)) {
          reachedByKeyboard = true;
          break;
        }
      }

      expect(reachedByKeyboard, 'first contents link must be reachable by Tab').toBe(true);
      const focusStyle = await firstContentsLink.evaluate((element) => {
        const style = getComputedStyle(element);
        return { outlineStyle: style.outlineStyle, outlineWidth: parseFloat(style.outlineWidth) };
      });
      expect(focusStyle.outlineStyle).toBe('solid');
      expect(focusStyle.outlineWidth).toBeGreaterThan(0);

      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(/#entry-2026-11-16$/);
      await expect(page.locator('#entry-2026-11-16')).toBeVisible();
    });

    test('reduced-motion preference removes smooth scrolling and nav transitions', async ({ browser }) => {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 1000 },
        reducedMotion: 'reduce'
      });
      const page = await context.newPage();
      await page.goto(edition.route, { waitUntil: 'domcontentloaded' });

      const motion = await page.evaluate(() => {
        const link = document.querySelector('.change-log-index nav a');
        return {
          scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
          transitionDuration: getComputedStyle(link).transitionDuration,
          transitionProperty: getComputedStyle(link).transitionProperty
        };
      });

      expect(motion.scrollBehavior).toBe('auto');
      expect(motion.transitionDuration.split(',').every((value) => parseFloat(value) <= 0.001)).toBe(true);
      await context.close();
    });
  });
}
