import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONFIG } from '../assets/js/config.js';

test('config is frozen', () => {
  assert.ok(Object.isFrozen(CONFIG));
  assert.ok(Object.isFrozen(CONFIG.ads));
});

test('contact numbers are in international format', () => {
  assert.match(CONFIG.whatsappNumber, /^966\d{9}$/);
  assert.match(CONFIG.phoneNumber, /^\+966\d{9}$/);
});

test('Google Ads conversion is configured', () => {
  assert.match(CONFIG.ads.id, /^AW-\d+$/);
  assert.ok(CONFIG.ads.leadLabel.length > 0);
  assert.ok(CONFIG.ads.leadValue > 0);
});
