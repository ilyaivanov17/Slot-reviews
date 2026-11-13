# Slot Reviews — privacy data-flow inventory

**Review date:** 10 November 2026  
**Status:** Internal technical inventory. This document is not a privacy notice or legal assessment.

## Scope reviewed

The inventory is based on the Astro source, Wrangler configuration, package manifest, the shared browser scripts and the interactive roulette implementation in the Slot Reviews feature branch.

## Observed website behaviour

- The site is built as static Astro pages and the current deployment configuration serves the generated `dist` assets through a Cloudflare Worker.
- The reviewed public page set is editorial content, casino research profiles, guides and a virtual European roulette table. The roulette uses virtual credits; no real-money deposit or withdrawal flow is implemented in the reviewed game code.
- The reviewed client scripts use GSAP / ScrollTrigger for interface motion and menu interactions. The roulette script keeps its game logic in the browser.
- In the reviewed client scripts, no explicit `fetch()`, XMLHttpRequest, WebSocket, `sendBeacon`, cookie access, localStorage or sessionStorage calls were found.
- The reviewed package manifest does not include an analytics or advertising SDK. No Google Analytics / Tag Manager snippet was found in the reviewed page shell.
- The reviewed public page set does not provide user registration, a contact-submission form, newsletter signup or payment form.
- These are source-code observations, not a packet capture or a guarantee that infrastructure providers or third-party hosts do not process connection data.

## External resources visible in source

- Google Fonts: page templates request stylesheets from `fonts.googleapis.com` and font files from `fonts.gstatic.com`.
- Pexels: page templates load photographs from `images.pexels.com`.

When a visitor's browser requests these assets, the relevant provider receives a normal network request and may process technical connection data under its own terms. The final notice must link the correct current provider privacy information and assess any applicable consent or transfer requirements.

## Hosting and infrastructure

The branch's Wrangler configuration deploys the generated static assets to Cloudflare Workers. Cloudflare may process connection and security data as part of delivering and protecting the service. The site owner still needs to verify the actual Cloudflare account configuration, contractual role, applicable data-processing terms, log settings, retention, subprocessors and transfer arrangements before describing them as facts in a public notice.

## Do not infer

This source review does not establish:
- the identity, address or contact details of the data controller;
- the legal basis for each processing purpose;
- exact server-log fields or log retention;
- the exact regions in which every provider processes data;
- cookie behaviour introduced by the production host, security layers or future integrations;
- affiliate click tracking or any future marketing pixels;
- the applicable data-subject request process or data-protection contact.

## Publication checklist

Before removing `noindex,nofollow` from the privacy notice:
1. Confirm the data controller's legal name, address and privacy contact.
2. Review the production deployment with a browser network / storage audit, including mobile and desktop.
3. Confirm Cloudflare's actual account, Workers, security and logging configuration and contractual data-processing terms.
4. Confirm whether and how Google Fonts and Pexels are loaded in the production edition; assess their privacy disclosures, legal basis and any consent requirements for the relevant audience.
5. Document any affiliate network, advertising, analytics, contact form, newsletter, embedded content or other processor if it is added.
6. Add accurate purposes, legal bases, recipients, retention periods, international transfer information and visitor rights after legal review.
7. Keep the notice out of the index until the missing controller and processing details are verified.

Re-run this inventory whenever analytics, advertising, contact forms, user accounts, embedded third-party widgets or new client-side storage are added.

## Public privacy notice update — 13 November 2026

The bilingual visitor-facing notice is maintained in:
- `src/pages/privacy.astro`
- `src/pages/de/privacy.astro`

The notice now describes the observed static-site functionality, technical request data, Cloudflare Workers delivery and Workers Logs, Google Fonts, Pexels, email correspondence, data-subject rights and the Saxon supervisory authority. The internal draft banners and internal editorial checklist wording have been removed from the public page. Both routes intentionally retain `noindex,nofollow` until the owner completes the applicable review.

Cloudflare's current Workers Logs documentation states a maximum retention of 3 days for Workers Free and 7 days for Workers Paid. This describes Workers Logs only; it must not be presented as the retention period for every category of Cloudflare edge, security or account data. The live Worker configuration enables `observability`, but the account-specific plan and service settings have not been independently inspected in this source review.

Still to verify internally before treating the privacy programme as fully reviewed:
1. Confirm the actual Cloudflare account plan, Workers Logs settings, any additional security/logging products, and the applicable customer DPA/subprocessor configuration.
2. Identify the provider hosting `info@slot-reviews.com` and review its processing terms and mailbox retention settings.
3. Perform a live Production browser/network/storage review on desktop and mobile, including actual cookie/storage state and external requests.
4. Confirm the processing purposes, legal bases and transfer safeguards against the actual deployed configuration and obtain qualified review where appropriate.

The public policy is a visitor-facing disclosure based on the currently inspected implementation and published provider documentation; this internal inventory remains the operational source for follow-up checks. A successful build or the removal of internal draft labels is not a legal compliance certification.
