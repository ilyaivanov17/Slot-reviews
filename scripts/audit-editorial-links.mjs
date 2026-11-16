import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const siteOrigin = 'https://slot-reviews.com';
const outputDirectory = path.resolve('dist');
const errors = [];
const checkedLinks = new Set();

async function collectHtml(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectHtml(fullPath));
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(fullPath);
  }
  return files;
}

function decodeEntities(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&#x27;', "'")
    .replaceAll('&#x2F;', '/');
}

function escapeRegExp(value) {
  return value.replace(/[|\\{}()[\]^$+*?.]/g, '\\$&');
}

function getHtmlPath(pathname) {
  let relativePath;
  try {
    relativePath = decodeURIComponent(pathname).replace(/^\/+/, '');
  } catch {
    return null;
  }
  const candidate = path.resolve(outputDirectory, relativePath);
  if (candidate !== outputDirectory && !candidate.startsWith(outputDirectory + path.sep)) return null;
  return candidate;
}

async function resolveTarget(pathname) {
  const candidate = getHtmlPath(pathname);
  if (!candidate) return null;
  const choices = pathname.endsWith('/')
    ? [path.join(candidate, 'index.html')]
    : [candidate, path.join(candidate, 'index.html')];
  for (const choice of choices) {
    try {
      const info = await stat(choice);
      if (info.isFile()) return choice;
      if (info.isDirectory()) {
        const indexPath = path.join(choice, 'index.html');
        const indexInfo = await stat(indexPath);
        if (indexInfo.isFile()) return indexPath;
      }
    } catch {
      // Try the next static-file candidate.
    }
  }
  return null;
}

async function audit() {
  const files = await collectHtml(outputDirectory);
  if (!files.length) throw new Error('No generated HTML files found in dist/. Run the build first.');

  const htmlByPath = new Map();
  for (const file of files) htmlByPath.set(file, await readFile(file, 'utf8'));

  // Check same-origin links, including fragments on the source page itself.
  for (const [sourceFile, html] of htmlByPath) {
    const relativeSource = path.relative(outputDirectory, sourceFile).split(path.sep).join('/');
    const sourceRoute = '/' + relativeSource.replace(/index\.html$/i, '');
    const sourceUrl = new URL(sourceRoute, siteOrigin);
    const hrefs = [...html.matchAll(/<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>/gi)];

    for (const match of hrefs) {
      const href = decodeEntities(match[1] ?? match[2] ?? match[3] ?? '').trim();
      if (!href || /^(?:mailto:|tel:|sms:|javascript:|data:|blob:)/i.test(href)) continue;

      let url;
      try {
        url = new URL(href, sourceUrl);
      } catch {
        errors.push(relativeSource + ': invalid link ' + href);
        continue;
      }
      if (url.origin !== siteOrigin) continue;

      const targetFile = url.pathname === sourceUrl.pathname
        ? sourceFile
        : await resolveTarget(url.pathname);
      if (!targetFile) {
        errors.push(relativeSource + ': broken internal link ' + href);
        continue;
      }

      if (url.hash && targetFile.endsWith('.html')) {
        const targetHtml = htmlByPath.get(targetFile) ?? await readFile(targetFile, 'utf8');
        let id;
        try {
          id = decodeURIComponent(url.hash.slice(1));
        } catch {
          errors.push(relativeSource + ': malformed anchor ' + href);
          continue;
        }
        const idPattern = new RegExp('\\bid\\s*=\\s*["\\x27]' + escapeRegExp(id) + '["\\x27]', 'i');
        const namePattern = new RegExp('<a\\b[^>]*\\bname\\s*=\\s*["\\x27]' + escapeRegExp(id) + '["\\x27]', 'i');
        if (!idPattern.test(targetHtml) && !namePattern.test(targetHtml)) {
          errors.push(relativeSource + ': missing internal anchor ' + href);
        }
      }
      checkedLinks.add(relativeSource + ' -> ' + href);
    }
  }

  const parityTopics = [
    ['market-scope', '/guides/how-to-read-a-casino-review/', '/de/guides/how-to-read-a-casino-review/'],
    ['source-check-date', '/guides/check-casino-licence/', '/de/guides/check-casino-licence/'],
    ['withdrawal-status', '/guides/withdrawal-terms/', '/de/guides/withdrawal-terms/'],
    ['bonus-cash-balance', '/guides/bonus-terms/', '/de/guides/bonus-terms/'],
    ['bonus-review-check', '/guides/bonus-terms/', '/de/guides/bonus-terms/'],
    ['game-review-check', '/guides/rtp-house-edge-volatility/', '/de/guides/rtp-house-edge-volatility/'],
    ['player-tool-verification', '/guides/player-protection-tools/', '/de/guides/player-protection-tools/']
  ];

  const findPage = (route) => path.join(outputDirectory, route.replace(/^\/+/, ''), 'index.html');

  // Keep the bilingual Editorial Updates timelines, navigation and correction policy in sync.
  const changeLogChecks = [
    {
      route: '/editorial-updates/',
      locale: 'en',
      correctionPhrases: [
        'For contact details, use the contact channel published',
        'We do not publish unverified allegations or personal information'
      ],
      methodologyHref: '/methodology/'
    },
    {
      route: '/de/editorial-updates/',
      locale: 'de',
      correctionPhrases: [
        'Verwenden Sie für Kontaktdaten den Kontaktweg',
        'keine unbestätigten Vorwürfe oder personenbezogenen Daten'
      ],
      methodologyHref: '/de/methodology/'
    }
  ];
  const changeLogArticleSets = [];

  for (const check of changeLogChecks) {
    const html = htmlByPath.get(findPage(check.route));
    if (!html) {
      errors.push('Missing Editorial Updates page ' + check.route);
      continue;
    }

    const articleIds = [...html.matchAll(/<article\\b[^>]*\\bid="([^"]+)"/gi)].map((match) => match[1]);
    changeLogArticleSets.push({ route: check.route, articleIds });

    const navMatch = html.match(/<aside\\b[^>]*class="[^"]*change-log-index[^"]*"[^>]*>[\\s\\S]*?<nav\\b[^>]*>([\\s\\S]*?)<\\/nav>/i);
    const navIds = [...(navMatch?.[1] ?? '').matchAll(/href="#([^"]+)"/gi)].map((match) => match[1]);
    if (!navMatch) {
      errors.push(check.route + ': editorial timeline navigation is missing');
    }
    for (const articleId of articleIds) {
      if (!navIds.includes(articleId)) {
        errors.push(check.route + ': timeline navigation is missing #' + articleId);
      }
    }
    if (!navIds.includes('change-log-corrections')) {
      errors.push(check.route + ': timeline navigation is missing the correction section');
    }

    const correctionMatch = html.match(/<div\\b[^>]*\\bid="change-log-corrections"[^>]*>([\\s\\S]*?)<\\/div>/i);
    if (!correctionMatch) {
      errors.push(check.route + ': correction guidance section is missing');
    } else {
      const correctionText = correctionMatch[1].replace(/<[^>]*>/g, ' ').replace(/\\s+/g, ' ');
      for (const phrase of check.correctionPhrases) {
        if (!correctionText.includes(phrase)) {
          errors.push(check.route + ': correction guidance is missing parity text: ' + phrase);
        }
      }
    }

    const regulatoryEntry = html.match(/<article\\b[^>]*\\bid="entry-regulatory-audit"[^>]*>([\\s\\S]*?)<\\/article>/i);
    if (!regulatoryEntry?.[1].includes('href="' + check.methodologyHref + '"')) {
      errors.push(check.route + ': regulatory source audit entry is missing its methodology link');
    }
  }

  if (changeLogArticleSets.length === 2 &&
      JSON.stringify(changeLogArticleSets[0].articleIds) !== JSON.stringify(changeLogArticleSets[1].articleIds)) {
    errors.push('English and German Editorial Updates pages must contain the same dated entries in the same order');
  }

  for (const [topic, enRoute, deRoute] of parityTopics) {
    for (const route of [enRoute, deRoute]) {
      const html = htmlByPath.get(findPage(route));
      if (!html) {
        errors.push('Missing generated editorial guide ' + route);
        continue;
      }
      if (!html.includes('data-editorial-topic="' + topic + '"')) {
        errors.push(route + ': missing bilingual editorial topic marker ' + topic);
      }
    }
  }

  const guideSlugs = [
    'how-to-read-a-casino-review',
    'check-casino-licence',
    'withdrawal-terms',
    'bonus-terms',
    'rtp-house-edge-volatility',
    'player-protection-tools'
  ];
  for (const locale of ['en', 'de']) {
    for (const slug of guideSlugs) {
      const route = locale === 'de' ? '/de/guides/' + slug + '/' : '/guides/' + slug + '/';
      const html = htmlByPath.get(findPage(route));
      if (!html?.includes('guide-related-reading')) {
        errors.push(route + ': related reading block is missing');
      }
    }
  }

  // The methodology pages must explain the same evidence classes and scoring framework.
  const methodologyChecks = [
    ['/methodology/', ['id="evidence-labels"', 'Regulator register', 'Operator-published', 'review-score-table']],
    ['/de/methodology/', ['id="evidence-labels"', 'Aufsichtsregister', 'Angabe des Betreibers', 'review-score-table']]
  ];
  for (const [route, expected] of methodologyChecks) {
    const html = htmlByPath.get(findPage(route));
    if (!html) {
      errors.push('Missing methodology page ' + route);
      continue;
    }
    const visibleText = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
    const compactText = visibleText.replace(/\s+/g, '');
    for (const item of expected) {
      if (!html.includes(item)) errors.push(route + ': missing methodology item ' + item);
    }
    for (const weight of ['20', '15', '10']) {
      if (!compactText.includes(weight + '%')) errors.push(route + ': review scoring table is missing weight ' + weight + '%');
    }
  }

  // Status badges on all four market pages must explain exact, related and unmatched domains.
  for (const locale of ['en', 'de']) {
    for (const market of ['germany', 'great-britain']) {
      const route = locale === 'de' ? '/de/markets/' + market + '/' : '/markets/' + market + '/';
      const html = htmlByPath.get(findPage(route));
      if (!html) {
        errors.push('Missing market explorer ' + route);
        continue;
      }
      if (!html.includes('market-status-guide')) errors.push(route + ': domain-status explanation is missing');
      const expected = locale === 'de' ? 'Was die Domain-Kennzeichnungen bedeuten' : 'What the domain labels mean';
      if (!html.includes(expected)) errors.push(route + ': localized domain-status explanation is missing');
    }
  }

  const landingChecks = [
    ['/guides/', ['/markets/', '/regulators/']],
    ['/de/guides/', ['/de/markets/', '/de/regulators/']],
    ['/casinos/', ['/regulators/', '/regulatory-watch/', '/markets/great-britain/']],
    ['/de/casinos/', ['/de/regulators/', '/de/regulatory-watch/', '/de/markets/great-britain/']]
  ];
  for (const [route, expectedLinks] of landingChecks) {
    const html = htmlByPath.get(findPage(route));
    if (!html) {
      errors.push('Missing section landing page ' + route);
      continue;
    }
    for (const target of expectedLinks) {
      if (!html.includes('href="' + target + '"')) {
        errors.push(route + ': missing research navigation link ' + target);
      }
    }
  }

  if (errors.length) {
    console.error('Editorial and internal-link audit failed with ' + errors.length + ' issue(s):');
    for (const error of errors) console.error(' - ' + error);
    process.exitCode = 1;
    return;
  }

  console.log(
    'Editorial and internal-link audit passed: ' + files.length + ' HTML files, ' +
    checkedLinks.size + ' internal links, 7 bilingual guide topic pairs, 12 related-reading blocks, ' +
    'methodology evidence/scoring parity, bilingual change-log entry/navigation/correction parity, four market-status guides and four landing-page navigation sets.'
  );
}

audit().catch((error) => {
  console.error('Editorial and internal-link audit failed:', error);
  process.exitCode = 1;
});
