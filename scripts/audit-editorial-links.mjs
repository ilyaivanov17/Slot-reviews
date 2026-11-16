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
  return value.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&#x27;', "'").replaceAll('&#x2F;', '/');
}
function escapeRegExp(value) { return value.replace(/[.*+?^$()|[\]\\]/g, '\\$&'); }
function getHtmlPath(pathname) {
  let relativePath;
  try { relativePath = decodeURIComponent(pathname).replace(/^\/+/, ''); } catch { return null; }
  const candidate = path.resolve(outputDirectory, relativePath);
  if (candidate !== outputDirectory && !candidate.startsWith(outputDirectory + path.sep)) return null;
  return candidate;
}
async function resolveTarget(pathname) {
  const candidate = getHtmlPath(pathname);
  if (!candidate) return null;
  const choices = pathname.endsWith('/') ? [path.join(candidate, 'index.html')] : [candidate, path.join(candidate, 'index.html')];
  for (const choice of choices) {
    try {
      const info = await stat(choice);
      if (info.isFile()) return choice;
      if (info.isDirectory()) {
        const indexPath = path.join(choice, 'index.html');
        const indexInfo = await stat(indexPath);
        if (indexInfo.isFile()) return indexPath;
      }
    } catch { /* try next candidate */ }
  }
  return null;
}
async function audit() {
  const files = await collectHtml(outputDirectory);
  if (!files.length) throw new Error('No generated HTML files found in dist/. Run the build first.');
  const htmlByPath = new Map();
  for (const file of files) htmlByPath.set(file, await readFile(file, 'utf8'));
  for (const [sourceFile, html] of htmlByPath) {
    const hrefs = [...html.matchAll(/<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>/gi)];
    for (const match of hrefs) {
      const href = decodeEntities(match[1] ?? match[2] ?? match[3] ?? '').trim();
      if (!href || href.startsWith('#') || /^(?:mailto:|tel:|sms:|javascript:|data:|blob:)/i.test(href)) continue;
      let url;
      try { url = new URL(href, siteOrigin); } catch { errors.push(path.relative(outputDirectory, sourceFile) + ': invalid link ' + href); continue; }
      if (url.origin !== siteOrigin) continue;
      const targetFile = await resolveTarget(url.pathname);
      if (!targetFile) { errors.push(path.relative(outputDirectory, sourceFile) + ': broken internal link ' + href); continue; }
      if (url.hash && targetFile.endsWith('.html')) {
        const targetHtml = htmlByPath.get(targetFile) ?? await readFile(targetFile, 'utf8');
        const id = decodeURIComponent(url.hash.slice(1));
        const idPattern = new RegExp('\\bid\\s*=\\s*["\\x27]' + escapeRegExp(id) + '["\\x27]', 'i');
        const namePattern = new RegExp('<a\\b[^>]*\\bname\\s*=\\s*["\\x27]' + escapeRegExp(id) + '["\\x27]', 'i');
        if (!idPattern.test(targetHtml) && !namePattern.test(targetHtml)) errors.push(path.relative(outputDirectory, sourceFile) + ': missing internal anchor ' + href);
      }
      checkedLinks.add(path.relative(outputDirectory, sourceFile) + ' -> ' + href);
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
  for (const [topic, enRoute, deRoute] of parityTopics) {
    for (const route of [enRoute, deRoute]) {
      const html = htmlByPath.get(findPage(route));
      if (!html) { errors.push('Missing generated editorial guide ' + route); continue; }
      if (!html.includes('data-editorial-topic="' + topic + '"')) errors.push(route + ': missing bilingual editorial topic marker ' + topic);
    }
  }
  for (const locale of ['en', 'de']) {
    for (const slug of ['how-to-read-a-casino-review','check-casino-licence','withdrawal-terms','bonus-terms','rtp-house-edge-volatility','player-protection-tools']) {
      const route = locale === 'de' ? '/de/guides/' + slug + '/' : '/guides/' + slug + '/';
      const html = htmlByPath.get(findPage(route));
      if (!html?.includes('guide-related-reading')) errors.push(route + ': related reading block is missing');
    }
  }
  if (errors.length) {
    console.error('Editorial and internal-link audit failed with ' + errors.length + ' issue(s):');
    for (const error of errors) console.error(' - ' + error);
    process.exitCode = 1;
    return;
  }
  console.log('Editorial and internal-link audit passed: ' + files.length + ' HTML files, ' + checkedLinks.size + ' internal links, 7 bilingual topic pairs and 12 related-reading blocks.');
}
audit().catch((error) => { console.error('Editorial and internal-link audit failed:', error); process.exitCode = 1; });
