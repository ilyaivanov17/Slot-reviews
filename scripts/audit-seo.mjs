import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const siteOrigin = 'https://slot-reviews.com';
const outputDirectory = path.resolve('dist');
const errors = [];

async function collectPages(directory, relative = '') {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    const childPath = relative ? path.join(relative, entry.name) : entry.name;

    if (entry.isDirectory()) {
      files.push(...await collectPages(fullPath, childPath));
    } else if (entry.isFile() && entry.name === 'index.html') {
      files.push({ filePath: fullPath, relativePath: childPath.split(path.sep).join('/') });
    }
  }

  return files;
}

function decodeEntities(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&apos;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>');
}

function getAttribute(tag, attributeName) {
  const pattern = new RegExp('(?:^|\\s)' + attributeName + '\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27|([^\\s>]+))', 'i');
  const match = tag.match(pattern);
  return match ? decodeEntities(match[1] ?? match[2] ?? match[3] ?? '') : null;
}

function getTags(html, name) {
  return html.match(new RegExp('<' + name + '\\b[^>]*>', 'gi')) ?? [];
}

function getMetaContent(html, name) {
  const tag = getTags(html, 'meta').find((item) =>
    getAttribute(item, 'name')?.toLowerCase() === name.toLowerCase()
  );
  return tag ? getAttribute(tag, 'content') : null;
}

function getPropertyContent(html, property) {
  const tag = getTags(html, 'meta').find((item) =>
    getAttribute(item, 'property')?.toLowerCase() === property.toLowerCase()
  );
  return tag ? getAttribute(tag, 'content') : null;
}

function routeFromRelativePath(relativePath) {
  if (relativePath === 'index.html') return '/';
  return '/' + relativePath.replace(/index\.html$/i, '');
}

function issue(route, message) {
  errors.push(route + ': ' + message);
}

function parseUrl(value) {
  try {
    return value ? new URL(value) : null;
  } catch {
    return null;
  }
}

async function audit() {
  const pageFiles = await collectPages(outputDirectory);
  if (pageFiles.length === 0) {
    throw new Error('No generated index.html pages found in dist/. Run the site build first.');
  }

  const pages = [];
  const routes = new Set();

  for (const item of pageFiles) {
    const route = routeFromRelativePath(item.relativePath);
    if (routes.has(route)) {
      issue(route, 'duplicate generated route');
      continue;
    }
    routes.add(route);

    const html = await readFile(item.filePath, 'utf8');
    const titleMatches = [...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
    const metaTags = getTags(html, 'meta');
    const descriptions = metaTags.filter((tag) =>
      getAttribute(tag, 'name')?.toLowerCase() === 'description'
    );
    const canonicalTags = getTags(html, 'link').filter((tag) =>
      (getAttribute(tag, 'rel') ?? '').toLowerCase().split(/\s+/).includes('canonical')
    );
    const robots = (getMetaContent(html, 'robots') ?? '').toLowerCase().split(/[\s,]+/).filter(Boolean);
    const noindex = robots.includes('noindex');
    const htmlTag = getTags(html, 'html')[0] ?? '';
    const lang = getAttribute(htmlTag, 'lang');
    const canonicalValue = canonicalTags.length === 1 ? getAttribute(canonicalTags[0], 'href') : null;
    const canonical = parseUrl(canonicalValue);
    const description = descriptions.length === 1 ? getAttribute(descriptions[0], 'content') : null;
    const ogUrl = getPropertyContent(html, 'og:url');
    const alternates = getTags(html, 'link')
      .filter((tag) => (getAttribute(tag, 'rel') ?? '').toLowerCase().split(/\s+/).includes('alternate'))
      .map((tag) => ({
        hreflang: getAttribute(tag, 'hreflang')?.toLowerCase() ?? null,
        href: getAttribute(tag, 'href')
      }));

    if (titleMatches.length !== 1 || !titleMatches[0][1].replace(/<[^>]+>/g, '').trim()) {
      issue(route, 'expected exactly one non-empty <title>');
    }
    if (descriptions.length !== 1 || !description?.trim()) {
      issue(route, 'expected exactly one non-empty meta description');
    }
    if (canonicalTags.length !== 1 || !canonicalValue || !canonical) {
      issue(route, 'expected exactly one valid canonical link');
    } else {
      if (canonical.origin !== siteOrigin) issue(route, 'canonical must use ' + siteOrigin);
      if (canonical.pathname !== route || canonical.search || canonical.hash) {
        issue(route, 'canonical must match the clean route without query or fragment');
      }
    }

    const expectedLang = route === '/de' || route.startsWith('/de/') ? 'de' : 'en';
    if (lang !== expectedLang) issue(route, 'html lang should be "' + expectedLang + '"');
    if (!ogUrl || !canonical || ogUrl !== canonical.href) {
      issue(route, 'og:url must match the canonical URL');
    }

    if (noindex && !robots.includes('nofollow')) {
      issue(route, 'noindex pages should also include nofollow under the current site policy');
    }
    if (noindex && alternates.length > 0) {
      issue(route, 'noindex pages must not emit hreflang alternates');
    }

    pages.push({
      route,
      noindex,
      lang,
      canonical: canonical?.href ?? null,
      alternates
    });
  }

  const pagesByRoute = new Map(pages.map((page) => [page.route, page]));
  const indexablePages = pages.filter((page) => !page.noindex);
  const canonicalOwners = new Map();

  for (const page of indexablePages) {
    if (!page.canonical) continue;
    const existing = canonicalOwners.get(page.canonical);
    if (existing) issue(page.route, 'canonical duplicates indexable route ' + existing);
    else canonicalOwners.set(page.canonical, page.route);
  }

  for (const page of indexablePages) {
    const englishRoute = page.route.startsWith('/de/') ? page.route.slice(3) : page.route;
    const germanRoute = englishRoute === '/' ? '/de/' : '/de' + englishRoute;
    const englishPage = pagesByRoute.get(englishRoute);
    const germanPage = pagesByRoute.get(germanRoute);
    const hasPublishedPair = Boolean(englishPage && germanPage && !englishPage.noindex && !germanPage.noindex);

    const alternateMap = new Map();
    for (const alternate of page.alternates) {
      if (!alternate.hreflang || !alternate.href) {
        issue(page.route, 'hreflang alternate is missing hreflang or href');
        continue;
      }
      if (alternateMap.has(alternate.hreflang)) {
        issue(page.route, 'duplicate hreflang "' + alternate.hreflang + '"');
      }
      alternateMap.set(alternate.hreflang, alternate.href);

      const target = parseUrl(alternate.href);
      if (!target) {
        issue(page.route, 'invalid hreflang URL for "' + alternate.hreflang + '"');
        continue;
      }
      if (target.origin !== siteOrigin || target.search || target.hash) {
        issue(page.route, 'hreflang URLs must be clean URLs on the production origin');
        continue;
      }

      const targetPage = pagesByRoute.get(target.pathname);
      if (!targetPage || targetPage.noindex || targetPage.canonical !== target.href) {
        issue(page.route, 'hreflang "' + alternate.hreflang + '" must point to an indexable canonical page');
      }
      if (alternate.hreflang === 'en' && target.pathname.startsWith('/de/')) {
        issue(page.route, 'hreflang="en" must point to the English edition');
      }
      if (alternate.hreflang === 'de' && !(target.pathname === '/de/' || target.pathname.startsWith('/de/'))) {
        issue(page.route, 'hreflang="de" must point to the German edition');
      }
      if (alternate.hreflang === 'x-default' && (target.pathname === '/de/' || target.pathname.startsWith('/de/'))) {
        issue(page.route, 'x-default must point to the English edition');
      }
    }

    if (!hasPublishedPair && page.alternates.length > 0) {
      issue(page.route, 'hreflang alternates exist but no published English/German page pair was found');
    }

    if (hasPublishedPair) {
      const expected = {
        en: englishPage.canonical,
        de: germanPage.canonical,
        'x-default': englishPage.canonical
      };
      for (const [code, href] of Object.entries(expected)) {
        if (alternateMap.get(code) !== href) {
          issue(page.route, 'expected hreflang="' + code + '" to point to ' + href);
        }
      }
      if (alternateMap.size !== 3) {
        issue(page.route, 'expected exactly en, de and x-default hreflang links');
      }

      const counterpart = page.lang === 'de' ? englishPage : germanPage;
      const reciprocalCode = page.lang === 'de' ? 'en' : 'de';
      if (counterpart && counterpart.alternates.length > 0) {
        const reciprocal = counterpart.alternates.find((item) => item.hreflang === reciprocalCode);
        if (reciprocal?.href !== page.canonical) {
          issue(page.route, 'hreflang links must be reciprocal with ' + counterpart.route);
        }
      } else {
        issue(page.route, 'the paired language page is missing reciprocal hreflang links');
      }
    }
  }

  const sitemapPath = path.join(outputDirectory, 'sitemap.xml');
  let sitemapXml;
  try {
    sitemapXml = await readFile(sitemapPath, 'utf8');
  } catch {
    throw new Error('dist/sitemap.xml is missing. The build must generate the sitemap.');
  }

  const sitemapUrls = [...sitemapXml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)]
    .map((match) => decodeEntities(match[1].trim()));
  const sitemapSet = new Set(sitemapUrls);

  if (sitemapUrls.length !== sitemapSet.size) {
    issue('/sitemap.xml', 'contains duplicate URLs');
  }
  for (const page of indexablePages) {
    if (page.canonical && !sitemapSet.has(page.canonical)) {
      issue('/sitemap.xml', 'is missing indexable page ' + page.canonical);
    }
  }
  for (const url of sitemapSet) {
    if (!indexablePages.some((page) => page.canonical === url)) {
      issue('/sitemap.xml', 'contains a URL that is not an indexable page: ' + url);
    }
  }

  if (errors.length > 0) {
    console.error('SEO audit failed with ' + errors.length + ' issue(s):');
    for (const message of errors) console.error(' - ' + message);
    process.exitCode = 1;
    return;
  }

  console.log(
    'SEO audit passed: ' + pages.length + ' generated pages, ' +
    indexablePages.length + ' indexable URLs, ' +
    (pages.length - indexablePages.length) + ' noindex pages, sitemap parity and bilingual hreflang verified.'
  );
}

audit().catch((error) => {
  console.error('SEO audit failed:', error);
  process.exitCode = 1;
});
