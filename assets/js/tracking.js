/**
 * Analytics + Google Ads conversion.
 * gtag itself is bootstrapped in gtag.js (classic script, loaded first).
 */
import { CONFIG } from './config.js';
import { buildWhatsAppLink } from './utils.js';

/** Push a custom event to dataLayer (for GTM / GA4 if added later). */
export function track(event, params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

/** Fire the Google Ads lead conversion. */
export function sendLeadConversion(channel) {
  track('lead_contact', { channel });
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', 'conversion', {
    send_to: `${CONFIG.ads.id}/${CONFIG.ads.leadLabel}`,
    value: CONFIG.ads.leadValue,
    currency: CONFIG.ads.currency,
    transport_type: 'beacon',
  });
}

/**
 * Wire every [data-contact="phone|whatsapp"] link to the numbers in CONFIG
 * and count each tap as a lead. Numbers live in one place only.
 */
export function bindContactLinks(attribution = {}, root = document) {
  const whatsappUrl = buildWhatsAppLink(
    CONFIG.whatsappNumber,
    CONFIG.whatsappMessage,
    attribution.utm_campaign,
  );

  root.querySelectorAll('[data-contact="whatsapp"]').forEach((a) => {
    a.href = whatsappUrl;
    a.addEventListener('click', () => sendLeadConversion('whatsapp'));
  });

  root.querySelectorAll('[data-contact="phone"]').forEach((a) => {
    a.href = `tel:${CONFIG.phoneNumber}`;
    a.addEventListener('click', () => sendLeadConversion('phone'));
  });
}
