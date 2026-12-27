/**
 * Site configuration — the ONLY place to change phone numbers,
 * tracking IDs or conversion values. Everything else reads from here.
 */
export const CONFIG = Object.freeze({
  /** WhatsApp number in international format, digits only. */
  whatsappNumber: '966567076890',

  /** Call number. Not printed on the page; used only in tel: links. */
  phoneNumber: '+966507640903',

  /** Default WhatsApp message (the ad campaign is appended when known). */
  whatsappMessage: 'السلام عليكم، أريد استشارة بخصوص سداد المتعثرات',

  /**
   * Google Ads lead conversion. Fired when a visitor taps WhatsApp or Call
   * (the page has no form — contact happens directly).
   */
  ads: Object.freeze({
    id: 'AW-18636225713',
    leadLabel: 'R6mMCM2nkc0dELH5uLZF',
    currency: 'SAR',
    leadValue: 100,
  }),

  /** Query-string keys captured from ad clicks. */
  attributionKeys: Object.freeze(['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid']),

  limits: Object.freeze({ param: 100 }),
});
