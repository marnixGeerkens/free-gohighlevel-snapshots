import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const forbidden = /token|secret|password|phone|email|contact|conversation|locationid|credential/i;

export function validateInventory(inventory) {
  const errors = [];
  if (!inventory?.checkedAt) errors.push('missing checkedAt');
  if (!Array.isArray(inventory?.assets)) errors.push('assets must be an array');
  for (const asset of inventory?.assets ?? []) {
    for (const key of Object.keys(asset)) {
      if (forbidden.test(key)) errors.push(`forbidden field: ${key}`);
    }
  }
  return errors;
}

async function main() {
  const inventory = JSON.parse(await readFile(new URL('../data/master-snapshot.json', import.meta.url), 'utf8'));
  const errors = validateInventory(inventory);
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('Inventory is safe to publish.');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
