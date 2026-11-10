# Slot Reviews — language edition policy

## Publication model

- English is the source edition and keeps the existing root URLs.
- German is a separately authored edition under `/de/`.
- Spanish (`/es/`) and French (`/fr/`) remain planned until their complete page sets are written and reviewed.
- Do not create placeholder pages or expose a language as published merely because its locale code exists in configuration.

The language switcher, locale metadata and `hreflang` output must reflect only editions that have actually been published.

## Editorial standard for every language

A localized page is a separate editorial work, not a line-by-line translation.

For each page, the editor must independently review:

1. Search intent and the phrasing a reader would naturally use in the target language.
2. The page title, meta description, H1, introduction, section order, examples, internal links and calls to action.
3. Terminology used by the target audience, while preserving official company names, regulator names, licence identifiers and quoted legal categories.
4. The local context and any market-specific explanation needed to make the page accurate.
5. Whether the available evidence supports every claim on that page.

The localized page may use a different heading structure and examples where that improves clarity or better answers the target reader's question. It must preserve the publication's evidence standard and must not invent facts to make two editions appear different.

## Regulatory and market evidence

Language and jurisdiction are separate dimensions.

- Never infer that an operator is available or authorised in a country because a page is written in that country's language.
- Never copy a licence conclusion from one jurisdiction to another.
- Keep brand, contracting company, licence holder, licence, domain, product and jurisdiction as separate records.
- Check regulator sources and operator terms for the specific legal entity, website version, activity and market being described.
- Label operator-published statements separately from regulator-register evidence.
- If records conflict or do not establish a claim, preserve the uncertainty rather than resolving it by translation.
- Do not claim hands-on testing, payment timings, customer-support quality or product scores unless the relevant tests have actually been performed and recorded.

Spanish- and French-language editions must not imply a single regulatory market. Any country-specific page or claim must identify the territory and rely on evidence for that territory.

## Technical SEO and navigation

- Keep a self-referencing canonical URL on each published page.
- Emit reciprocal `hreflang` links only for equivalent pages that exist in both published editions.
- Keep English as `x-default`.
- Use the correct document `lang`, Open Graph locale, localized title and localized description.
- Include only published editions in the language switcher and locale alternates.
- Do not send readers to placeholder routes or silently label a missing translation as complete.
- Preserve English URLs. A localized slug may differ where it is clearer or more natural, provided the locale route map is explicit.

## Release gate for a localized page

A page is ready only when all of the following are true:

- The copy is authored and edited for the target-language reader.
- The title, description, H1, headings, image alternative text and links have been reviewed.
- Every regulatory or market-specific statement has an appropriate source for the exact territory and entity.
- Internal links stay within the correct language edition where an equivalent page exists.
- Canonical, `hreflang`, document language, sitemap and indexing directives are correct.
- The page has been checked at desktop and mobile widths.
- The page has editorial approval and a checked-on date where evidence is involved.

## Rollout order

1. Finish the English source edition and its page-quality audit.
2. Revisit and complete the German edition against the same standard.
3. Build and review the Spanish edition as a complete, independent set.
4. Build and review the French edition as a complete, independent set.

Do not start the next language merely to increase the number of URLs. Prefer a smaller set of complete, accurate editions over a larger set of thin or duplicated pages.
