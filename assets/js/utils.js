/**
 * Pure helpers (no DOM access) — covered by tests/utils.test.js.
 */

const CONTROL_AND_BIDI = /[\u0000-\u001f\u007f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g;

/** Strip control / bidi-override characters, trim and cap length. */
export function clean(value, maxLength = 200) {
  return String(value ?? '').replace(CONTROL_AND_BIDI, '').trim().slice(0, maxLength);
}

/**
 * Allow-list a URL parameter before it is stored or reused.
 * gclid: [A-Za-z0-9_-] only. UTM: letters, digits, space, _ . -
 */
export function safeParam(key, value, maxLength = 100) {
  const v = clean(value, maxLength);
  if (!v) return '';
  const pattern = key === 'gclid' ? /^[A-Za-z0-9_-]+$/ : /^[\p{L}\p{N} _.\-]+$/u;
  return pattern.test(v) ? v : '';
}

/** Prefilled WhatsApp link; adds the ad campaign so sales know the lead source. */
export function buildWhatsAppLink(number, message, campaign = '') {
  const text = campaign ? `${message}\n(${campaign})` : message;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/** sessionStorage that never throws (Safari private mode, blocked storage). */
export const storage = {
  get(key) {
    try { return globalThis.sessionStorage?.getItem(key) ?? null; } catch { return null; }
  },
  set(key, value) {
    try { globalThis.sessionStorage?.setItem(key, value); } catch { /* ignore */ }
  },
};
