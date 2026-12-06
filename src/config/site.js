/**
 * FlashlineTV — central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for FlashlineTV.
 */

export const site = {
  name: 'FlashlineTV',
  shortName: 'FlashlineTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Flashline TV', 'Flash Line TV', 'Flashline IPTV', 'FlashlineTV IPTV', 'flashlinetv.shop'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-11-29',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.flashlinetv.shop',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Cinema-grade live TV, sport and box sets in up to 4K.',
  description:
    'FlashlineTV is a 4K IPTV service for the USA, Canada and Europe with 50,000+ live channels, 200,000+ films and series, an EPG guide, 1 to 3 screens and 24/7 WhatsApp help.',
  ogImage: '/og/flashlinetv-share.png',
  themeColor: '#060b18',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi FlashlineTV, I would like some details about your IPTV plans.',
  header: 'Hello FlashlineTV, I have a question before ordering.',
  support: 'Hello FlashlineTV, I need help getting set up.',
  help: (topic) => `Hello FlashlineTV, I checked "${topic}" in your help centre and still need assistance.`,
  installation: (device) => `Hello FlashlineTV, please help me set up the service on my ${device}.`,
  plan: (planLabel, devices) =>
    `Hi FlashlineTV, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. What are the next steps?`,
  planPrice: (planLabel, devices, price) =>
    `Hi FlashlineTV, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} for ${price}. What are the next steps?`,
  channels: 'Hello FlashlineTV, could you check whether some channels I follow are in your line-up?',
  category: (name) => `Hello FlashlineTV, I would like more information about your ${name} section.`,
  freeTrial: 'Hello FlashlineTV, I would like to try the service with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hello FlashlineTV, I am interested in the ${credits}-credit reseller pack (${price}).`
      : 'Hello FlashlineTV, I would like information about becoming a reseller.',
  resellerDemo: 'Hello FlashlineTV, can I get a walkthrough of the reseller panel before I buy credits?',
  footer: 'Hello FlashlineTV, I have a question for your team.',
};
