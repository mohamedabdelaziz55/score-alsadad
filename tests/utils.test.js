import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clean, safeParam, buildWhatsAppLink } from '../assets/js/utils.js';

test('clean strips control and bidi characters and trims', () => {
  assert.equal(clean('  hi\u202e\u0007 there '), 'hi there');
  assert.equal(clean('abcdef', 3), 'abc');
  assert.equal(clean(null), '');
});

test('safeParam accepts valid UTM values', () => {
  assert.equal(safeParam('utm_campaign', 'simah_defaults'), 'simah_defaults');
  assert.equal(safeParam('utm_term', 'سداد متعثرات سمة'), 'سداد متعثرات سمة');
});

test('safeParam rejects HTML / script payloads', () => {
  assert.equal(safeParam('utm_campaign', '<script>alert(1)</script>'), '');
  assert.equal(safeParam('utm_source', 'a"onmouseover=x'), '');
});

test('safeParam is strict for gclid', () => {
  assert.equal(safeParam('gclid', 'Cj0KCQ-abc_123'), 'Cj0KCQ-abc_123');
  assert.equal(safeParam('gclid', 'abc def'), '');
});

test('buildWhatsAppLink encodes message and appends campaign', () => {
  const plain = buildWhatsAppLink('966500000000', 'مرحبا');
  assert.equal(plain, `https://wa.me/966500000000?text=${encodeURIComponent('مرحبا')}`);

  const withCampaign = buildWhatsAppLink('966500000000', 'مرحبا', 'simah_defaults');
  assert.ok(decodeURIComponent(withCampaign.split('text=')[1]).endsWith('(simah_defaults)'));
});
