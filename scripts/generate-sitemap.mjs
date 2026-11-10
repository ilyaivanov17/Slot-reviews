import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const siteOrigin = 'https://slot-reviews.com';
const outputDirectory = path.resolve('dist');

async function findPageFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await findPageFiles(fullPath));
    } else if (entry.isFile() && entry.name === 'index.html') {
      files.push(fullPath);
    }
  }

  return files;
}

function getAttribute(tag, attributeName) {
  const pattern = new RegExp(
    '\\b' + attributeName + '\\s*=\\s*(?:"([^"]*)"|\\'([^\\']*)\\'|([^\\s>]+))',
    'i'
  );
  const match = tag.match(pattern);
  return match ? (match[1] ?? match[2] ?? match[3] ?? '') : null;
}

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

async function generateSitemap() {
  const pageFiles = await findPageFiles(outputDirectory);
  const canonicalUrls = new Set();

  for (const filePath of pageFiles) {
    const html = await readFile(filePath, 'utf8');
    const metaTags = html.match(/<meta\b[^>]*>/gi) ?? [];
    const robotsTag = metaTags.find((tag) => getAttribute(tag, 'name')?.toLowerCase() === 'robots');
    const robotsContent = robotsTag ? getAttribute(robotsTag, 'content') ?? '' : '';

    if (robotsContent.toLowerCase().includes('noindex')) {
      continue;
    }

    const linkTags = html.match(/<link\b[^>]*>/gi) ?? [];
    const canonicalTag = linkTags.find((tag) => {
      const rel = getAttribute(tag, 'rel')?.toLowerCase().split(/\s+/) ?? [];
      return rel.includes('canonical');
    });

    if (!canonicalTag) {
      throw new Error('Missing canonical link in ' + path.relative(outputDirectory, filePath));
    }

    const canonicalValue = getAttribute(canonicalTag, 'href');
    if (!canonicalValue) {
      throw new Error('Empty canonical URL in ' + path.relative(outputDirectory, filePath));
    }

    const canonicalUrl = new URL(canonicalValue);
    if (canonicalUrl.origin !== siteOrigin || canonicalUrl.search || canonicalUrl.hash) {
      throw new Error('Invalid canonical URL in sitemap candidate: ' + canonicalValue);
    }

    canonicalUrls.add(canonicalUrl.href);
  }

  if (canonicalUrls.size === 0) {
    throw new Error('No indexable canonical pages were found; sitemap was not generated.');
  }

  const sortedUrls = [...canonicalUrls].sort((a, b) => {
    if (a === siteOrigin + '/') return -1;
    if (b === siteOrigin + '/') return 1;
    return a.localeCompare(b);
  });

  const entries = sortedUrls.map((url) => '  <url><loc>' + escapeXml(url) + '</loc></url>').join('\n');
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    '</urlset>',
    ''
  ].join('\n');

  await writeFile(path.join(outputDirectory, 'sitemap.xml'), sitemap, 'utf8');
  console.log('Generated sitemap.xml with ' + sortedUrls.length + ' indexable URLs.');
}

generateSitemap().catch((error) => {
  console.error('Sitemap generation failed:', error);
  process.exitCode = 1;
});
