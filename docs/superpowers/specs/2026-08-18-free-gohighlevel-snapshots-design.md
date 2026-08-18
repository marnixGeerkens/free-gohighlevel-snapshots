# Free GoHighLevel Snapshots: Public Discovery Hub

## Purpose

Build a fast public GitHub Pages site that helps prospective GoHighLevel users understand the RocketLauncher Master Snapshot, learn what it contains, and start a free 30-day trial through the RocketLauncher referral route.

## Audience and job

The primary reader is a local-business owner, agency owner, or marketer evaluating GoHighLevel. The site has one job: answer what the snapshot is, what it includes, how to get it free, and why RocketLauncher University can help them use it.

## Public promise

The Master Snapshot is presented as included with the 30-day trial route. The site must never imply that GoHighLevel itself is permanently free, guarantee rankings or revenue, or claim that every integration works without the visitor configuring their own account.

## Content architecture

The published site has seven indexable pages:

1. Home: the snapshot's value proposition, one primary trial CTA, and a compact verified inventory.
2. Get the snapshot: step-by-step 30-day-trial and in-app import route, with clear ownership and setup boundaries.
3. Asset library: an index of every safe-to-publish asset category, linked to individual explanations.
4. Automations: workflow groups, what triggers them, what they do, and the safe activation sequence.
5. AI agents: Voice AI and AI-agent capabilities, prerequisites, and responsible-use setup.
6. Websites and funnels: reusable websites, funnels, forms, pipelines, and how custom values make them portable.
7. RocketLauncher University: learning path, RocketLauncher.ai, and links to the community and trial.

Each asset entry must state its purpose, inputs, outputs, dependencies, activation status, and a plain-language explanation. A source-inventory JSON file is the only editable inventory source; a small build script generates the HTML pages, sitemap, robots file, and indexable asset cards from it.

## Evidence and asset handling

The content must be grounded in a fresh, read-only inventory of the Master Snapshot location. It may publish names, categories, statuses, counts, generalized trigger/action descriptions, and sanitized custom-value keys. It must not publish credentials, private integration data, contact details, conversations, live phone numbers, account IDs, tokens, custom-value values, or raw GHL exports.

Any previously known count is historical until a current live read confirms it. The generated site displays an "inventory checked" date and describes the inventory as a public guide, not an importable backup.

## SEO and generative-search approach

The site uses descriptive, human-readable URLs; one H1 per page; concise titles and meta descriptions; internal links between the asset explanations and setup guide; accessible semantic HTML; a canonical URL per page; `robots.txt`; an XML sitemap; and `Organization`, `WebSite`, `FAQPage`, `BreadcrumbList`, and `ItemList` JSON-LD only where it matches visible page content.

The pages must be useful without a search engine: original explanations, named author/publisher, a clear update date, direct trial route, safe setup steps, and no fabricated testimonials, ratings, or ranking promises. This follows Google guidance that normal SEO fundamentals remain relevant to AI features, and that structured data must represent visible content.

Google Search Console submission and any future custom-domain connection remain post-deployment operator tasks; the repository provides a checklist, not a claim that Google has indexed the site.

## Visual direction

The site should feel like an operator's launch board rather than a generic SaaS landing page: deep navy foundation, electric cobalt for navigation/action, warm signal orange only for the primary trial action, and a documentation-like grid. The signature element is a visual "system map" at the top of the home page that shows how website, forms, automations, CRM pipelines, Voice AI, and University support connect.

Use system fonts to keep the site extremely fast and self-contained. Respect reduced motion, provide clear keyboard focus, and be fully usable at 320px width.

## Delivery and verification

The repository publishes through GitHub Pages using GitHub Actions. It includes a Node-based static-site builder and test suite that validates generated pages, canonical URLs, primary CTA URL, metadata, structured-data presence, sitemap entries, and robots directives. CI runs the test suite and build; a Pages deployment workflow publishes from the build result.

## Non-goals

- Publishing raw snapshot exports or account data.
- Claiming automatic Google ranking, AI Overview inclusion, earnings, or lead volume.
- Auto-enabling workflows or Voice AI in a visitor's account.
- Replacing official GoHighLevel product, legal, billing, or privacy documentation.
