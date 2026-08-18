# Free GoHighLevel Snapshots Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish a fast, public GitHub Pages discovery hub that documents the sanitized RocketLauncher Master Snapshot and converts qualified visitors into 30-day-trial starts.

**Architecture:** Keep one safe inventory source in `data/master-snapshot.json`. A dependency-free Node builder validates it, creates static HTML pages from structured content, and writes crawl artifacts. Node's native test runner verifies content and SEO contracts before the Pages workflow deploys `dist/`.

**Tech Stack:** Node.js 20+, native `node:test`, static HTML/CSS/JavaScript, GitHub Actions, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-08-18-free-gohighlevel-snapshots-design.md`

## Global Constraints

- Use only a fresh, read-only Master Snapshot inventory; never record secrets, IDs, contact data, or custom-value values.
- The primary trial URL is exactly `https://www.gohighlevel.com/highlevel-bootcamp?fp_ref=rocketlauncher`.
- Include visible links to `https://rocketlauncher.ai` and RocketLauncher University.
- Present the Master Snapshot as included with the 30-day-trial route; do not say GoHighLevel is permanently free.
- Do not claim guaranteed rankings, AI Overview inclusion, leads, earnings, or functionality without visitor configuration.
- Every JSON-LD claim must be visible on the page it describes.
- Use semantic HTML, one H1 per page, keyboard focus, and reduced-motion support.

---

### Task 1: Safe inventory source and validation

**Files:**
- Create: `package.json`
- Create: `data/master-snapshot.json`
- Create: `scripts/validate-inventory.mjs`
- Create: `test/inventory.test.mjs`

**Interfaces:**
- Consumes: `data/master-snapshot.json`.
- Produces: `validateInventory(inventory): string[]` and an inventory with `checkedAt`, `summary`, `categories`, and `assets`.

- [ ] **Step 1: Write the failing validation test**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateInventory } from '../scripts/validate-inventory.mjs';

test('rejects an asset that contains a secret-shaped field', () => {
  const errors = validateInventory({ assets: [{ name: 'Unsafe', token: 'abc' }] });
  assert.match(errors.join('\n'), /forbidden field: token/);
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test test/inventory.test.mjs`

Expected: FAIL because `scripts/validate-inventory.mjs` does not exist.

- [ ] **Step 3: Implement the validator and sanitized inventory**

```js
const forbidden = /token|secret|password|phone|email|contact|conversation|locationId|value/i;
export function validateInventory(inventory) {
  const errors = [];
  for (const asset of inventory.assets ?? []) {
    for (const key of Object.keys(asset)) if (forbidden.test(key)) errors.push(`forbidden field: ${key}`);
  }
  return errors;
}
```

Fill the inventory using only live, read-only names/counts/statuses and normalized keys: `name`, `category`, `purpose`, `inputs`, `outputs`, `dependencies`, `activation`.

- [ ] **Step 4: Run tests and validate the data**

Run: `node --test test/inventory.test.mjs && node scripts/validate-inventory.mjs`

Expected: PASS and `Inventory is safe to publish.`

- [ ] **Step 5: Commit**

```bash
git add package.json data/master-snapshot.json scripts/validate-inventory.mjs test/inventory.test.mjs
git commit -m "feat: add sanitized snapshot inventory"
```

### Task 2: Static site generator and public pages

**Files:**
- Create: `scripts/build.mjs`
- Create: `src/site-data.mjs`
- Create: `src/styles.css`
- Create: `test/build.test.mjs`
- Create: `dist/` (generated; ignored)

**Interfaces:**
- Consumes: validated inventory and `SITE_URL` from `src/site-data.mjs`.
- Produces: `buildSite({ outDir, inventory }): Promise<string[]>`, and seven HTML files: home, get-the-snapshot, asset-library, automations, ai-agents, websites-and-funnels, and rocketlauncher-university.

- [ ] **Step 1: Write the failing build contract test**

```js
test('build writes every public page with one H1 and the trial CTA', async () => {
  const pages = await buildSite({ outDir, inventory });
  assert.equal(pages.length, 7);
  const home = await readFile(join(outDir, 'index.html'), 'utf8');
  assert.equal((home.match(/<h1/g) ?? []).length, 1);
  assert.match(home, /fp_ref=rocketlauncher/);
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test test/build.test.mjs`

Expected: FAIL because `buildSite` is not exported.

- [ ] **Step 3: Implement builder, page copy, and visual system**

Create reusable `pageShell({ title, description, path, body, jsonLd })` that emits semantic header, main, footer, canonical link, title, description, and visible update date. Build the seven pages from data, including a website-to-CRM system map, practical asset cards, and one primary `Start your 30-day trial` CTA on each page.

- [ ] **Step 4: Run build test and inspect output**

Run: `node --test test/build.test.mjs && node scripts/build.mjs && rg -n '<h1|fp_ref=rocketlauncher|rocketlauncher.ai' dist`

Expected: PASS, seven generated pages, and all three markers found.

- [ ] **Step 5: Commit**

```bash
git add scripts/build.mjs src/site-data.mjs src/styles.css test/build.test.mjs .gitignore
git commit -m "feat: build public snapshot discovery site"
```

### Task 3: SEO, GEO, and operations documentation

**Files:**
- Create: `scripts/seo-artifacts.mjs`
- Create: `docs/SEARCH-CONSOLE-CHECKLIST.md`
- Create: `docs/CONTENT-SOURCES.md`
- Modify: `test/build.test.mjs`

**Interfaces:**
- Consumes: canonical page paths returned by `buildSite`.
- Produces: `dist/sitemap.xml`, `dist/robots.txt`, and page-specific visible JSON-LD.

- [ ] **Step 1: Write failing SEO artifact assertions**

```js
test('build emits canonical crawl artifacts and honest JSON-LD', async () => {
  await buildSite({ outDir, inventory });
  assert.match(await readFile(join(outDir, 'robots.txt'), 'utf8'), /Sitemap: https:\/\/marnixgeerkens.github.io\/free-gohighlevel-snapshots\/sitemap.xml/);
  assert.match(await readFile(join(outDir, 'sitemap.xml'), 'utf8'), /<loc>https:\/\/marnixgeerkens.github.io\/free-gohighlevel-snapshots\/asset-library\/<\/loc>/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test test/build.test.mjs`

Expected: FAIL because the crawl artifacts do not exist.

- [ ] **Step 3: Generate crawl artifacts and write operator guidance**

Generate absolute canonical URLs, root `robots.txt`, and XML sitemap from the page list. Add JSON-LD only for Organization/WebSite, BreadcrumbList, FAQPage, and ItemList that have matching visible HTML. Document sources and a post-launch Search Console checklist, including sitemap submission and Rich Results Test validation.

- [ ] **Step 4: Run SEO regression tests**

Run: `node --test test/build.test.mjs && node scripts/build.mjs`

Expected: PASS and `dist/robots.txt` plus `dist/sitemap.xml` exist.

- [ ] **Step 5: Commit**

```bash
git add scripts/seo-artifacts.mjs docs/SEARCH-CONSOLE-CHECKLIST.md docs/CONTENT-SOURCES.md test/build.test.mjs
git commit -m "feat: add SEO and generative-search foundations"
```

### Task 4: Continuous verification and GitHub Pages publication

**Files:**
- Create: `.github/workflows/verify.yml`
- Create: `.github/workflows/pages.yml`
- Create: `README.md`

**Interfaces:**
- Consumes: `npm test` and `npm run build`.
- Produces: CI validation on pushes and a Pages artifact deployment from `dist/`.

- [ ] **Step 1: Write a failing workflow-presence test**

```js
test('repository declares test and build scripts', () => {
  assert.equal(packageJson.scripts.test, 'node --test');
  assert.equal(packageJson.scripts.build, 'node scripts/build.mjs');
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `node --test test/build.test.mjs`

Expected: FAIL until `package.json` includes the script contract.

- [ ] **Step 3: Add workflows and public README**

The verification workflow uses `actions/checkout@v4`, `actions/setup-node@v4`, `npm test`, and `npm run build`. The Pages workflow uses `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, and `actions/deploy-pages@v4`; it has `pages: write` and `id-token: write` permissions. The README leads with the trial CTA, RocketLauncher.ai, University, public-safety boundary, and local commands.

- [ ] **Step 4: Run the full verification suite**

Run: `npm test && npm run build && git diff --check && git status --short`

Expected: tests pass, static site builds, no whitespace errors, and only intended uncommitted files appear.

- [ ] **Step 5: Commit and push**

```bash
git add .github/workflows README.md package.json test/build.test.mjs
git commit -m "ci: publish and verify snapshot discovery hub"
git push
```
