import test from 'node:test';
import assert from 'node:assert/strict';
import { validateInventory } from '../scripts/validate-inventory.mjs';

test('rejects an asset that contains a secret-shaped field', () => {
  const errors = validateInventory({ assets: [{ name: 'Unsafe', token: 'abc' }] });
  assert.match(errors.join('\n'), /forbidden field: token/);
});

test('accepts a public asset description', () => {
  const errors = validateInventory({
    checkedAt: '2026-08-18',
    summary: {},
    assets: [{
      name: 'Welcome sequence',
      category: 'Automations',
      purpose: 'Helps a new lead receive a next step.',
      inputs: ['Form submission'],
      outputs: ['Follow-up task'],
      dependencies: ['A configured sender'],
      activation: 'Review then publish',
    }],
  });
  assert.deepEqual(errors, []);
});
