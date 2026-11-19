import { test, expect } from '@playwright/test';

const locales = [
  {
    code: 'en',
    directory: '/slots/',
    providers: '/providers/',
    mechanics: '/mechanics/',
    gameName: 'Starburst',
    providerName: 'NetEnt'
  },
  {
    code: 'de',
    directory: '/de/slots/',
    providers: '/de/providers/',
    mechanics: '/de/mechanics/',
    gameName: 'Starburst',
    providerName: 'NetEnt'
  }
];

const slugs = [
  'gates-of-olympus',
  'sweet-bonanza',
  'starburst',
  'gonzos-quest',
  'book-of-dead',
  'reactoonz',
  'money-train-4',
  'pirots-3',
  'jammin-jars',
  'pink-elephants',
  'the-dog-house',
  'big-bass-bonanza',
  'big-bass-bonanza-1000',
  'dead-or-alive',
  'rise-of-olympus',
  'temple-tumble',
  'money-train-3',
  'nitropolis-4',
  'oxygen-3',
  'razor-shark',
  'sword-of-khans-reborn',
  'midas-golden-touch-2'
];

test.describe('Bilingual slot database', () => {
  for (const item of locales) {
    test(item.code + ': catalogue exposes all twenty-two source profiles and working filters', async ({ page }) => {
      const response = await page.goto(item.directory, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('.primary-nav')).toContainText(/Slots|Mechaniken/i);
      await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(2);
      await expect(page.locator('.header-cta')).toHaveAttribute('href', item.code === 'de' ? '/de/slots/' : '/slots/');
      await expect(page.locator('[data-slot-card]')).toHaveCount(22);
      if (item.code === 'de') {
        await expect(page.locator('[data-slot-card]').first()).toContainText(/Walzen|Raster/);
      }
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new URL(item.directory, 'https://slot-reviews.com').toString());
      const directoryAlternate = item.code === 'de' ? 'en' : 'de';
      const directoryAlternateRoute = item.code === 'de' ? item.directory.replace('/de/', '/') : '/de' + item.directory;
      await expect(page.locator('link[rel="alternate"][hreflang="' + directoryAlternate + '"]')).toHaveAttribute('href', new URL(directoryAlternateRoute, 'https://slot-reviews.com').toString());

      const search = page.locator('#slot-search');
      const provider = page.locator('#slot-provider');
      const mechanic = page.locator('#slot-mechanic');
      await search.fill(item.gameName);
      await expect(page.locator('[data-slot-card]:visible')).toHaveCount(1);
      await expect(page.locator('[data-slot-card]:visible')).toContainText(item.gameName);

      await search.fill('');
      await provider.selectOption('pragmatic-play');
      await expect(page.locator('[data-slot-card]:visible')).toHaveCount(5);
      await expect(page).toHaveURL(/provider=pragmatic-play/);

      await mechanic.selectOption('tumble');
      await expect(page.locator('[data-slot-card]:visible')).toHaveCount(2);
      await expect(page).toHaveURL(/provider=pragmatic-play.*mechanic=tumble|mechanic=tumble.*provider=pragmatic-play/);

      await page.locator('#slot-reset').click();
      await expect(page.locator('[data-slot-card]:visible')).toHaveCount(22);
      await expect(page.locator('#slot-count')).toContainText('22');
      await expect(page).not.toHaveURL(/provider=|mechanic=|q=/);

      await page.goto(item.directory + '?q=Starburst', { waitUntil: 'domcontentloaded' });
      await expect(page.locator('#slot-search')).toHaveValue('Starburst');
      await expect(page.locator('[data-slot-card]:visible')).toHaveCount(1);

      await page.goto(item.directory + '?provider=netent', { waitUntil: 'domcontentloaded' });
      await expect(page.locator('#slot-provider')).toHaveValue('netent');
      await expect(page.locator('[data-slot-card]:visible')).toHaveCount(3);

      await page.goto(item.directory + '?mechanic=multipliers', { waitUntil: 'domcontentloaded' });
      await expect(page.locator('#slot-mechanic')).toHaveValue('multipliers');
      await expect(page.locator('[data-slot-card]:visible').first()).toBeVisible();
    });

    test(item.code + ': providers and mechanics directories link to catalogue filters', async ({ page }) => {
      await page.goto(item.providers, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('.slot-taxonomy-card')).toHaveCount(7);
      await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(2);
      await expect(page.locator('link[rel="alternate"][hreflang="' + (item.code === 'de' ? 'en' : 'de') + '"]')).toHaveAttribute('href', new URL(item.code === 'de' ? '/providers/' : '/de/providers/', 'https://slot-reviews.com').toString());
      await expect(page.locator('.slot-taxonomy-card').filter({ hasText: item.providerName }).locator('h2 a')).toHaveAttribute('href', /providers\/netent/);
      await expect(page.locator('.slot-taxonomy-card').filter({ hasText: item.providerName }).locator('.slot-taxonomy-card__filter')).toHaveAttribute('href', /provider=netent/);

      await page.goto(item.mechanics, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('.slot-taxonomy-card')).toHaveCount(23);
      await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(2);
      await expect(page.locator('link[rel="alternate"][hreflang="' + (item.code === 'de' ? 'en' : 'de') + '"]')).toHaveAttribute('href', new URL(item.code === 'de' ? '/mechanics/' : '/de/mechanics/', 'https://slot-reviews.com').toString());
      await expect(page.locator('.slot-taxonomy-card').filter({ hasText: /Multipliers|Multiplikatoren/ }).locator('h2 a')).toHaveAttribute('href', /mechanics\/multipliers/);
      await expect(page.locator('.slot-taxonomy-card').filter({ hasText: /Multipliers|Multiplikatoren/ }).locator('.slot-taxonomy-card__filter')).toHaveAttribute('href', /mechanic=multipliers/);
    });
  }
});

test.describe('Slot source profiles', () => {
  for (const locale of ['en', 'de']) {
    for (const slug of slugs) {
      const route = locale === 'de' ? '/de/slots/' + slug + '/' : '/slots/' + slug + '/';
      test(route + ' identifies source status and does not imply a casino test', async ({ page }) => {
        const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
        expect(response?.status()).toBe(200);
        await expect(page.locator('main h1')).toBeVisible();
        await expect(page.locator('.slot-profile__status')).toContainText(/NO GAMEPLAY TEST|KEIN SPIELTEST/);
        if (locale === 'de') {
          await expect(page.locator('.slot-profile__facts')).not.toContainText(/Video slot|reels|rows|paylines|fixed/i);
        }
        await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(2);
      await expect(page.locator('.slot-profile__intro .slot-eyebrow a')).toHaveAttribute('href', /providers\//);
        await expect(page.locator('.slot-profile__evidence a[href^="https://"]')).toBeVisible();
        await expect(page.locator('.slot-profile__disclaimer')).toContainText(/No independent gameplay score|keine unabhängige Spielbewertung/i);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new URL(route, 'https://slot-reviews.com').toString());
        const alternateRoute = locale === 'de' ? route.replace('/de/', '/') : '/de' + route;
        await expect(page.locator('link[rel="alternate"][hreflang="' + (locale === 'de' ? 'en' : 'de') + '"]')).toHaveAttribute('href', new URL(alternateRoute, 'https://slot-reviews.com').toString());
      });
    }
  }

  test('published provider game maths is separated from verified casino configurations', async ({ page }) => {
    await page.goto('/slots/the-dog-house/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('6,750×');
    await expect(page.locator('.slot-profile__evidence a').filter({ hasText: 'launch article' })).toBeVisible();

    await page.goto('/slots/big-bass-bonanza/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__math')).toContainText('10, 15 or 20 free spins');
    await expect(page.locator('.slot-profile__facts')).toContainText('2,000×');

    await page.goto('/slots/big-bass-bonanza-1000/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('20,000×');
    await expect(page.locator('.slot-profile__facts')).toContainText('1,000×');

    await page.goto('/slots/gates-of-olympus/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__math')).toContainText('20 paylines');
    await expect(page.locator('.slot-profile__math')).toContainText('2× to 500×');
    await expect(page.locator('.slot-profile__math')).toContainText('15 free spins');

    await page.goto('/slots/the-dog-house/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__math')).toContainText('reels 2, 3 and 4');
    await expect(page.locator('.slot-profile__facts')).toContainText('6,750×');

    await page.goto('/slots/sweet-bonanza/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('21,175×');
    await expect(page.locator('.slot-profile__math')).toContainText('21,175×');
  });

  test('published NetEnt RTP values are labelled as provider references', async ({ page }) => {
    await page.goto('/slots/starburst/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('96.08%');
    await expect(page.locator('.slot-profile__math')).toContainText('23% hit frequency');
    await expect(page.locator('.slot-profile__facts')).toContainText(/provider/i);
    await expect(page.locator('.slot-profile__evidence')).toContainText('Casino-level RTP variants have not been verified');

    await page.goto('/slots/book-of-dead/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('5,000×');
    await expect(page.locator('.slot-profile__math')).toContainText('10 free spins');

    await page.goto('/slots/gonzos-quest/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('95.97%');
    await expect(page.locator('.slot-profile__math')).toContainText('41% hit frequency');
    await expect(page.locator('.slot-profile__math')).toContainText('15×');

    await page.goto('/slots/jammin-jars/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('96.83% / 94.25%');
    await expect(page.locator('.slot-profile__math')).toContainText('19,998.5×');
    await expect(page.locator('.slot-profile__facts')).toContainText('Highest observed win');
    await expect(page.locator('.slot-profile__evidence')).toContainText('RTP may vary per casino');

    await page.goto('/slots/dead-or-alive/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('96.82%');
    await expect(page.locator('.slot-profile__math')).toContainText('30% hit frequency');
    await expect(page.locator('.slot-profile__facts')).toContainText('8,600×');

    await page.goto('/slots/pink-elephants/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('96.1%');
    await expect(page.locator('.slot-profile__math')).toContainText('8,200×');
    await expect(page.locator('.slot-profile__facts')).toContainText('Max exposure');
  });



  test('additional provider profiles preserve RTP variants and distinct payout metrics', async ({ page }) => {
    await page.goto('/slots/rise-of-olympus/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__math')).toContainText('100× the bet');
    await expect(page.locator('.slot-profile__facts')).toContainText('RTP not stated');

    await page.goto('/slots/temple-tumble/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('90.00%');
    await expect(page.locator('.slot-profile__math')).toContainText('templetumble_90');
    await expect(page.locator('.slot-profile__evidence')).toContainText('alternative UK GameID');

    await page.goto('/slots/money-train-3/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('90.00%');
    await expect(page.locator('.slot-profile__facts')).toContainText('94.00%');
    await expect(page.locator('.slot-profile__facts')).toContainText('100,000×');

    await page.goto('/slots/nitropolis-4/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('50,000×');
    await expect(page.locator('.slot-profile__math')).toContainText('sticky Nitro Reels');

    await page.goto('/slots/oxygen-3/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('25,000×');
    await expect(page.locator('.slot-profile__math')).toContainText('Oxygen Meter');

    await page.goto('/slots/razor-shark/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('96.70% / 94.06%');
    await expect(page.locator('.slot-profile__facts')).toContainText('1×–2,500×');
    await expect(page.locator('.slot-profile__facts')).not.toContainText(/Max Win/);

    await page.goto('/slots/sword-of-khans-reborn/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('95.36%');
    await expect(page.locator('.slot-profile__facts')).toContainText('10,000×');
    await expect(page.locator('.slot-profile__facts')).toContainText('Max exposure');

    await page.goto('/slots/midas-golden-touch-2/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('94.27%');
    await expect(page.locator('.slot-profile__facts')).toContainText('15,000×');
    await expect(page.locator('.slot-profile__facts')).toContainText('Max exposure');
  });

  test('games without a provider-published RTP show an explicit missing-data state', async ({ page }) => {
    await page.goto('/slots/gates-of-olympus/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.slot-profile__facts')).toContainText('RTP not stated in the provider source reviewed');
    await expect(page.locator('.slot-profile__facts')).not.toContainText(/96\.|95\./);
  });
});

test('homepage is slot-first while preserving the existing roulette demo component', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle(/Slot Database & Reviews/i);
  await expect(page.locator('main h1')).toContainText('Know the game');
  await expect(page.locator('.home-roulette-3d')).toBeVisible();
  await expect(page.locator('.home-roulette-demo-link')).toHaveAttribute('href', '/roulette/');
  await expect(page.locator('.slot-home-featured [data-slot-card]')).toHaveCount(6);
  await expect(page.locator('.slot-home-featured')).toContainText('The Dog House');
  await expect(page.locator('.slot-home-featured')).toContainText('Big Bass Bonanza');
  await expect(page.locator('.slot-home-featured')).toHaveCount(1);
});


test.describe('German long-tail market research', () => {
  for (const item of [
    { route: '/markets/germany/virtual-slots/', language: 'en', domain: 'jollie.de' },
    { route: '/de/markets/germany/virtual-slots/', language: 'de', domain: 'jollie.de' }
  ]) {
    test(item.language + ': local virtual-slot domains are sourced and scope-limited', async ({ page }) => {
      const response = await page.goto(item.route, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('main')).toContainText(item.domain);
      await expect(page.locator('main')).toContainText('Rootz Limited');
      await expect(page.locator('main')).toContainText('Skill On Net Limited');
      await expect(page.locator('main')).toContainText('spinmodo.de');
      await expect(page.locator('main')).toContainText('Modo Operations Limited');
      await expect(page.locator('main')).toContainText('31 March 2025');
      await expect(page.locator('main')).toContainText('29 December 2022');
      await expect(page.locator('main')).toContainText('drueckglueck.de/casino');
      await expect(page.locator('main')).toContainText('Schleswig-Holstein');
      await expect(page.locator('main')).toContainText(/virtual slot games|virtuelle Automatenspiele/i);
      await expect(page.locator('main')).toContainText(/not.*permission.*online-casino|keine.*Erlaubnis.*Online-Casinospiele/i);
      await expect(page.locator('a[href*="gluecksspiel-behoerde.de"]')).toBeVisible();
      await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new URL(item.route, 'https://slot-reviews.com').toString());
      const alternateRoute = item.language === 'de' ? item.route.replace('/de/', '/') : '/de' + item.route;
      await expect(page.locator('link[rel="alternate"][hreflang="' + (item.language === 'de' ? 'en' : 'de') + '"]')).toHaveAttribute('href', new URL(alternateRoute, 'https://slot-reviews.com').toString());
    });
  }
});

test.describe('Casino review-stage language', () => {
  test('EN casino cards and profiles describe pending evidence instead of a blank rating', async ({ page }) => {
    await page.goto('/casinos/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.review-card-status').first()).toContainText('SOURCE RESEARCH');
    await expect(page.locator('.review-card-status').first()).toContainText('HANDS-ON REVIEW PENDING');
    await page.goto('/casinos/888casino/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.inner-hero-meta')).toContainText('HANDS-ON SCORE PENDING');
    await expect(page.locator('.review-status-card')).toContainText('WITHHELD');
  });

  test('DE casino cards and profiles describe pending evidence instead of a blank rating', async ({ page }) => {
    await page.goto('/de/casinos/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.review-card-status').first()).toContainText('QUELLENRECHERCHE');
    await expect(page.locator('.review-card-status').first()).toContainText('PRAXISTEST AUSSTEHEND');
    await page.goto('/de/casinos/888casino/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.inner-hero-meta')).toContainText('PRAXISBEWERTUNG AUSSTEHEND');
    await expect(page.locator('.review-status-card')).toContainText('ZURÜCKGEHALTEN');
  });
});


test.describe('Provider profile pages', () => {
  const providers = [
    { slug: 'pragmatic-play', count: 5 },
    { slug: 'netent', count: 3 },
    { slug: 'play-n-go', count: 3 },
    { slug: 'relax-gaming', count: 3 },
    { slug: 'elk-studios', count: 3 },
    { slug: 'push-gaming', count: 2 },
    { slug: 'thunderkick', count: 3 }
  ];

  for (const locale of ['en', 'de']) {
    for (const provider of providers) {
      const route = locale === 'de' ? '/de/providers/' + provider.slug + '/' : '/providers/' + provider.slug + '/';
      test(route + ' shows studio scope and only catalogue titles', async ({ page }) => {
        const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
        expect(response?.status()).toBe(200);
        await expect(page.locator('main h1')).toBeVisible();
        await expect(page.locator('main .slot-card')).toHaveCount(provider.count);
        await expect(page.locator('main')).toContainText(/not a complete|keine vollständige/i);
        await expect(page.locator('main a[target="_blank"][rel="noopener noreferrer"]')).toBeVisible();
        await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(2);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new URL(route, 'https://slot-reviews.com').toString());
        const alternate = locale === 'de' ? 'en' : 'de';
        const alternateRoute = locale === 'de' ? route.replace('/de/', '/') : '/de' + route;
        await expect(page.locator('link[rel="alternate"][hreflang="' + alternate + '"]')).toHaveAttribute('href', new URL(alternateRoute, 'https://slot-reviews.com').toString());
        await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', new URL(locale === 'de' ? route.replace('/de/', '/') : route, 'https://slot-reviews.com').toString());

      });
    }
  }
});

test.describe('Mechanic guide pages', () => {
  for (const locale of ['en', 'de']) {
    for (const mechanic of [
      'tumble','multipliers','free-spins','pay-anywhere','wilds','respins','paylines',
      'avalanche','cascades','expanding-symbols','cluster-pays','scatter-pays',
      'feature-collectors','grid-expansion','symbol-upgrades','collectors',
      'rainbow-feature','mystery-scatter','symbol-transform','re-triggers','sticky-wilds',
      'sticky-reels','nudge-reveal'
    ]) {
      const route = locale === 'de' ? '/de/mechanics/' + mechanic + '/' : '/mechanics/' + mechanic + '/';
      test(route + ' explains the mechanic and links documented game examples', async ({ page }) => {
        const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
        expect(response?.status()).toBe(200);
        await expect(page.locator('main h1')).toBeVisible();
        await expect(page.locator('main .mechanic-detail__explanation')).toBeVisible();
        await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(2);
        await expect(page.locator('main .mechanic-detail__notes li')).toHaveCount(3);
        await expect(page.locator('main .slot-card').first()).toBeVisible();
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new URL(route, 'https://slot-reviews.com').toString());
        const alternate = locale === 'de' ? 'en' : 'de';
        const alternateRoute = locale === 'de' ? route.replace('/de/', '/') : '/de' + route;
        await expect(page.locator('link[rel="alternate"][hreflang="' + alternate + '"]')).toHaveAttribute('href', new URL(alternateRoute, 'https://slot-reviews.com').toString());
        await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', new URL(locale === 'de' ? route.replace('/de/', '/') : route, 'https://slot-reviews.com').toString());

      });
    }
  }
});


test('German homepage presents the same curated game selection in German', async ({ page }) => {
  await page.goto('/de/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle(/Slot-Datenbank/i);
  await expect(page.locator('main h1')).toContainText('Das Spiel verstehen');
  await expect(page.locator('.slot-home-featured [data-slot-card]')).toHaveCount(6);
  await expect(page.locator('.slot-home-featured')).toContainText('The Dog House');
  await expect(page.locator('.slot-home-featured')).toContainText('Big Bass Bonanza');
  await expect(page.locator('.slot-home-featured')).toContainText('5 Walzen');
});


test.describe('Responsive slot-first experience', () => {
  const routes = [
    '/',
    '/de/',
    '/slots/',
    '/de/slots/',
    '/slots/starburst/',
    '/de/slots/starburst/',
    '/slots/temple-tumble/',
    '/de/slots/temple-tumble/',
    '/slots/razor-shark/',
    '/de/slots/razor-shark/',
    '/slots/midas-golden-touch-2/',
    '/de/slots/midas-golden-touch-2/',
    '/slots/big-bass-bonanza-1000/',
    '/de/slots/big-bass-bonanza-1000/',
    '/providers/pragmatic-play/',
    '/de/providers/pragmatic-play/',
    '/mechanics/free-spins/',
    '/de/mechanics/free-spins/',
    '/slot-methodology/',
    '/de/slot-methodology/',
    '/mechanics/sticky-wilds/',
    '/de/mechanics/sticky-wilds/',
    '/mechanics/sticky-reels/',
    '/de/mechanics/sticky-reels/',
    '/mechanics/nudge-reveal/',
    '/de/mechanics/nudge-reveal/',
    '/markets/germany/virtual-slots/',
    '/de/markets/germany/virtual-slots/'
  ];

  for (const width of [360, 390, 768]) {
    test('key EN/DE routes fit a ' + width + 'px viewport without horizontal overflow', async ({ page }) => {
      await page.setViewportSize({ width, height: 820 });
      for (const route of routes) {
        const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
        expect(response?.status(), route + ' should load at ' + width + 'px').toBe(200);
        const metrics = await page.evaluate(() => ({
          viewport: window.innerWidth,
          document: document.documentElement.scrollWidth,
          body: document.body.scrollWidth
        }));
        expect(metrics.document, route + ' document overflow at ' + width + 'px').toBeLessThanOrEqual(metrics.viewport);
        expect(metrics.body, route + ' body overflow at ' + width + 'px').toBeLessThanOrEqual(metrics.viewport);
        await expect(page.locator('main h1').first(), route + ' heading should remain visible').toBeVisible();
      }
    });
  }

  test('catalogue filters remain operable at a narrow mobile width', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 820 });
    await page.goto('/de/slots/', { waitUntil: 'domcontentloaded' });
    await page.locator('#slot-search').fill('Big Bass');
    await expect(page.locator('[data-slot-card]:visible')).toHaveCount(2);
    await page.locator('#slot-reset').click();
    await expect(page.locator('[data-slot-card]:visible')).toHaveCount(22);
    await expect(page.locator('#slot-provider')).toBeVisible();
    await expect(page.locator('#slot-mechanic')).toBeVisible();
  });
});


test.describe('Slot review methodology', () => {
  for (const item of [
    { route: '/slot-methodology/', language: 'en', title: /How we research and review slot games/i },
    { route: '/de/slot-methodology/', language: 'de', title: /So recherchieren und prüfen wir Spielautomaten/i }
  ]) {
    test(item.language + ': slot methodology distinguishes evidence from hands-on review', async ({ page }) => {
      const response = await page.goto(item.route, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toContainText(item.title);
      await expect(page.locator('main')).toContainText(/provider-published reference|vom Spielehersteller veröffentlichter RTP/i);
      await expect(page.locator('main')).toContainText(/casino-specific claim|casino-spezifische Aussage/i);
      await expect(page.locator('main')).toContainText(/max exposure|Max Exposure/i);
      await expect(page.locator('main')).toContainText(/score is withheld|keine numerische Bewertung/i);
      await expect(page.locator('main')).toContainText(/hands-on|Praxistest/i);
      await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(2);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new URL(item.route, 'https://slot-reviews.com').toString());
      const alternateRoute = item.language === 'de' ? '/slot-methodology/' : '/de/slot-methodology/';
      await expect(page.locator('link[rel="alternate"][hreflang="' + (item.language === 'de' ? 'en' : 'de') + '"]')).toHaveAttribute('href', new URL(alternateRoute, 'https://slot-reviews.com').toString());
    });
  }
});


test.describe('Slot methodology entry points', () => {
  test('EN and DE navigation points to the dedicated slot review methodology', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.primary-nav a').filter({ hasText: 'Slot method' })).toHaveAttribute('href', '/slot-methodology/');
    await page.goto('/de/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.primary-nav a').filter({ hasText: 'Spieltest-Methodik' })).toHaveAttribute('href', '/de/slot-methodology/');
  });

  test('catalogue and individual game pages link to slot methodology', async ({ page }) => {
    await page.goto('/slots/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('a[href="/slot-methodology/"]')).toBeVisible();
    await page.goto('/slots/starburst/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('a[href="/slot-methodology/"]')).toBeVisible();
  });
});
