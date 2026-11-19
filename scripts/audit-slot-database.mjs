import { readFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('dist');
const sourceRoot = path.resolve('src');
const origin = 'https://slot-reviews.com';
const errors = [];
const counts = { games: 0, providers: 0, mechanics: 0, generatedPages: 0 };

function between(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  const end = endMarker ? source.indexOf(endMarker, start) : source.length;
  if (start < 0 || end < 0) throw new Error('Could not locate source section: ' + startMarker);
  return source.slice(start, end);
}

function getAttr(tag, name) {
  const match = tag.match(new RegExp('(?:^|\\s)' + name + '\\s*=\\s*"([^"]*)"', 'i'));
  return match?.[1] ?? null;
}

function linkTags(html) {
  return html.match(/<link\b[^>]*>/gi) ?? [];
}

function jsonLdObjects(html, route) {
  const blocks = [...html.matchAll(/<script\b(?=[^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi)];
  const values = [];
  for (const block of blocks) {
    try {
      values.push(JSON.parse(block[1]));
    } catch (error) {
      errors.push(route + ': invalid JSON-LD: ' + error.message);
    }
  }
  return values;
}

function htmlPath(route) {
  return path.join(root, route.replace(/^\/+|\/+$/g, ''), 'index.html');
}

async function page(route, kind, expectedSchema) {
  const file = htmlPath(route);
  let html;
  try {
    html = await readFile(file, 'utf8');
    counts.generatedPages += 1;
  } catch {
    errors.push(route + ': generated HTML page is missing');
    return null;
  }

  const links = linkTags(html);
  const canonicals = links.filter((tag) => (getAttr(tag, 'rel') ?? '').toLowerCase().split(/\s+/).includes('canonical'));
  const expectedCanonical = new URL(route, origin).href;
  if (canonicals.length !== 1 || getAttr(canonicals[0] ?? '', 'href') !== expectedCanonical) {
    errors.push(route + ': canonical is missing, duplicated or not the production route');
  }

  const htmlTag = (html.match(/<html\b[^>]*>/i) ?? [''])[0];
  const expectedLanguage = route === '/de/' || route.startsWith('/de/') ? 'de' : 'en';
  if (getAttr(htmlTag, 'lang') !== expectedLanguage) {
    errors.push(route + ': html lang does not match the route');
  }

  const alternates = new Map();
  for (const tag of links.filter((item) => (getAttr(item, 'rel') ?? '').toLowerCase().split(/\s+/).includes('alternate'))) {
    const code = getAttr(tag, 'hreflang');
    const href = getAttr(tag, 'href');
    if (code && href) alternates.set(code, href);
  }
  const englishRoute = route.startsWith('/de/') ? route.slice(3) : route;
  const germanRoute = '/de' + englishRoute;
  const expectedEnglish = new URL(englishRoute, origin).href;
  const expectedGerman = new URL(germanRoute, origin).href;
  if (alternates.get('en') !== expectedEnglish || alternates.get('de') !== expectedGerman || alternates.get('x-default') !== expectedEnglish) {
    errors.push(route + ': expected reciprocal EN/DE and x-default hreflang links');
  }

  const objects = jsonLdObjects(html, route);
  const types = new Set(objects.map((item) => item['@type']));
  if (!types.has('Organization') || !types.has(expectedSchema)) {
    errors.push(route + ': expected Organization and ' + expectedSchema + ' JSON-LD');
  }

  const robotsTag = (html.match(/<meta\b(?=[^>]*name="robots")[^>]*>/i) ?? [''])[0];
  if (/noindex/i.test(getAttr(robotsTag, 'content') ?? '')) {
    errors.push(route + ': slot catalogue pages must remain indexable');
  }

  if (kind === 'game') {
    const evidenceStart = html.indexOf('class="slot-profile__evidence"');
    const evidenceEnd = evidenceStart >= 0 ? html.indexOf('</aside>', evidenceStart) : -1;
    const evidence = evidenceStart >= 0 && evidenceEnd > evidenceStart ? html.slice(evidenceStart, evidenceEnd) : '';
    if (!evidence || !/href="https?:\/\//i.test(evidence)) errors.push(route + ': primary provider source link is missing');
    if (!/Quelle zuletzt geprüft|Source last checked/.test(evidence)) errors.push(route + ': source check date label is missing');
    if (!/href="(?:\/de)?\/providers\//.test(html)) errors.push(route + ': provider profile link is missing');
    if (!/href="(?:\/de)?\/mechanics\//.test(html)) errors.push(route + ': mechanic guide links are missing');
    if (!/NO GAMEPLAY TEST|KEIN SPIELTEST/.test(html)) errors.push(route + ': source-only review status is not explicit');
  }

  if (kind === 'provider') {
    if (!/target="_blank"\s+rel="noopener noreferrer"/.test(html)) errors.push(route + ': official provider link or safe external-link attributes are missing');
  }

  if (kind === 'mechanic') {
    if (!html.includes('mechanic-detail__explanation')) errors.push(route + ': mechanic explanation block is missing');
    if (!html.includes('mechanic-detail__notes')) errors.push(route + ': verification checklist block is missing');
    if (!/class="slot-card(?:\s|")/.test(html)) errors.push(route + ': no documented game example is linked');
  }

  return html;
}

function recordsFromSlots(source) {
  const block = between(source, 'export const slots:', 'export type ProviderRecord');
  return block.split("\n  {\n    slug: '").slice(1).map((raw) => {
    const slug = raw.split("'")[0];
    const end = raw.indexOf("\n  },");
    return { slug, source: end >= 0 ? raw.slice(0, end) : raw };
  });
}

async function audit() {
  const [slotSource, taxonomySource, directoryComponent] = await Promise.all([
    readFile(path.join(sourceRoot, 'data/slots.ts'), 'utf8'),
    readFile(path.join(sourceRoot, 'data/slot-taxonomy.ts'), 'utf8'),
    readFile(path.join(sourceRoot, 'components/SlotDirectory.astro'), 'utf8')
  ]);

  const gameRecords = recordsFromSlots(slotSource);
  const providerBlock = between(slotSource, 'export const providers', 'export const mechanics');
  const providerSlugs = [...providerBlock.matchAll(/slug: '([^']+)'/g)].map((match) => match[1]);
  const mechanicBlock = between(slotSource, 'export const mechanics', 'export function getSlot');
  const mechanicSlugs = [...mechanicBlock.matchAll(/slug: '([^']+)'/g)].map((match) => match[1]);
  const guideBlock = between(taxonomySource, 'export const mechanicGuides', 'export function getMechanicGuide');
  const guideSlugs = [...guideBlock.matchAll(/slug: '([^']+)'/g)].map((match) => match[1]);

  counts.games = gameRecords.length;
  counts.providers = providerSlugs.length;
  counts.mechanics = guideSlugs.length;

  for (const [label, values] of [['game', gameRecords.map((item) => item.slug)], ['provider', providerSlugs], ['mechanic', guideSlugs]]) {
    if (new Set(values).size !== values.length) errors.push('Duplicate ' + label + ' slugs found in source data');
  }

  const guideSet = new Set(guideSlugs);
  const examples = new Set();
  for (const record of gameRecords) {
    if (!record.source.includes('sourceUrl:') || !record.source.includes('sourceLabel:') || !record.source.includes('checkedOn:')) {
      errors.push(record.slug + ': primary source URL, label or checked date is missing');
    }
    if (!record.source.includes('evidenceNote:')) errors.push(record.slug + ': evidence-scope note is missing');
    const tags = [...record.source.matchAll(/\{ slug: '([^']+)', en:/g)].map((match) => match[1]);
    for (const tag of tags) {
      if (!guideSet.has(tag)) errors.push(record.slug + ': mechanic tag has no matching guide: ' + tag);
      examples.add(tag);
    }
  }
  for (const slug of mechanicSlugs) {
    if (!guideSet.has(slug)) errors.push('Mechanic filter has no matching guide: ' + slug);
  }
  for (const slug of guideSlugs) {
    if (!examples.has(slug)) errors.push('Mechanic guide has no game example: ' + slug);
  }

  if (!directoryComponent.includes('new URLSearchParams(window.location.search)') || !directoryComponent.includes('history.replaceState')) {
    errors.push('SlotDirectory component: query initialisation or shareable URL synchronisation is missing');
  }

  for (const locale of ['en', 'de']) {
    const prefix = locale === 'de' ? '/de' : '';
    for (const record of gameRecords) {
      await page(prefix + '/slots/' + record.slug + '/', 'game', 'Article');
    }
    for (const slug of providerSlugs) {
      const route = prefix + '/providers/' + slug + '/';
      const html = await page(route, 'provider', 'CollectionPage');
      if (html) {
        const expectedCount = gameRecords.filter((record) => record.source.includes("providerSlug: '" + slug + "'")).length;
        const actualCount = [...html.matchAll(/class="slot-card(?:\s|")/g)].length;
        if (actualCount !== expectedCount) errors.push(route + ': expected ' + expectedCount + ' game cards, found ' + actualCount);
      }
    }
    for (const slug of guideSlugs) {
      await page(prefix + '/mechanics/' + slug + '/', 'mechanic', 'Article');
    }
    const catalogue = await page(prefix + '/slots/', 'directory', 'CollectionPage');
    if (catalogue) {
      const cardCount = [...catalogue.matchAll(/class="slot-card(?:\s|")/g)].length;
      if (cardCount !== gameRecords.length) errors.push(prefix + '/slots/: expected ' + gameRecords.length + ' game cards, found ' + cardCount);
    }
    const providerDirectory = await page(prefix + '/providers/', 'directory', 'CollectionPage');
    const mechanicDirectory = await page(prefix + '/mechanics/', 'directory', 'CollectionPage');
    if (providerDirectory && [...providerDirectory.matchAll(/class="slot-taxonomy-card(?:\s|")/g)].length !== providerSlugs.length) {
      errors.push(prefix + '/providers/: provider directory count does not match source data');
    }
    if (mechanicDirectory && [...mechanicDirectory.matchAll(/class="slot-taxonomy-card(?:\s|")/g)].length !== guideSlugs.length) {
      errors.push(prefix + '/mechanics/: mechanic directory count does not match source data');
    }
  }

  if (errors.length) {
    console.error('Slot database audit failed with ' + errors.length + ' issue(s):');
    for (const error of errors) console.error(' - ' + error);
    process.exitCode = 1;
    return;
  }

  console.log(
    'Slot database audit passed: ' + counts.games + ' game profiles, ' +
    counts.providers + ' provider profiles, ' + counts.mechanics +
    ' mechanic guides, EN/DE route pairs, primary sources, provider counts, game examples, JSON-LD and shareable filters.'
  );
}

audit().catch((error) => {
  console.error('Slot database audit failed:', error);
  process.exitCode = 1;
});
