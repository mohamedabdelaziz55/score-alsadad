/**
 * Ad attribution: read UTM / gclid from the landing URL and keep them for
 * the session, so the WhatsApp message can carry the campaign name.
 */
import { CONFIG } from './config.js';
import { safeParam, storage } from './utils.js';

export function captureAttribution(search = window.location.search) {
  const params = new URLSearchParams(search);
  const result = {};

  for (const key of CONFIG.attributionKeys) {
    const value = safeParam(key, params.get(key) ?? storage.get(key), CONFIG.limits.param);
    if (!value) continue;
    storage.set(key, value);
    result[key] = value;
  }

  return result;
}
