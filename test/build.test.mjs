import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import inventory from '../data/master-snapshot.json' with { type: 'json' };
import { buildSite } from '../scripts/build.mjs';

test('build writes every public page with one H1 and the trial CTA', async () => {
  const outDir = await mkdtemp(join(tmpdir(), 'free-snapshots-'));
  try {
    const pages = await buildSite({ outDir, inventory });
    assert.equal(pages.length, 7);
    const home = await readFile(join(outDir, 'index.html'), 'utf8');
    assert.equal((home.match(/<h1/g) ?? []).length, 1);
    assert.match(home, /fp_ref=rocketlauncher/);
    assert.match(home, /rocketlauncher.ai/);
  } finally {
    await rm(outDir, { recursive: true, force: true });
  }
});

test('inventory totals and page schema match the visible public guide', async () => {
  assert.equal(inventory.superAgentNames.length, inventory.summary.superAgents.total);
  const outDir = await mkdtemp(join(tmpdir(), 'free-snapshots-'));
  try {
    await buildSite({ outDir, inventory });
    const guide = await readFile(join(outDir, 'get-the-snapshot', 'index.html'), 'utf8');
    assert.match(guide, /<h2>Questions before you start<\/h2>/);
    assert.match(guide, /"@type":"FAQPage"/);
    assert.match(await readFile(join(outDir, 'robots.txt'), 'utf8'), /Sitemap: https:\/\/marnixgeerkens.github.io\/free-gohighlevel-snapshots\/sitemap.xml/);
  } finally {
    await rm(outDir, { recursive: true, force: true });
  }
});

test('repository declares the Pages publication workflow', async () => {
  const workflow = await readFile(new URL('../.github/workflows/pages.yml', import.meta.url), 'utf8');
  assert.match(workflow, /actions\/deploy-pages@v4/);
  assert.match(workflow, /npm run build/);
});
