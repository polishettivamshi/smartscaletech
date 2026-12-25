import { BOT_CONFIG } from '../telegram/config.js';

export const WHATSAPP_CONFIG = {
  companyName: BOT_CONFIG.companyName,
  founderName: BOT_CONFIG.founderName,
  websiteUrl: BOT_CONFIG.websiteUrl,
  email: BOT_CONFIG.email,
  location: BOT_CONFIG.location,
  approvedWebDevTimeline: BOT_CONFIG.approvedWebDevTimeline,
  defaultApiVersion: 'v23.0',
  maxTextBodyLength: 4096,
  maxInteractiveBodyLength: 1024,
  maxInteractiveHeaderLength: 60,
  maxInteractiveFooterLength: 60,
  maxButtonCount: 3,
  maxButtonTitleLength: 20,
  maxListButtonLabelLength: 20,
  maxListTotalRows: 10,
  maxListRowTitleLength: 24,
  maxListRowDescriptionLength: 72,
  maxListSectionTitleLength: 24,
  utm: {
    source: 'whatsapp',
    medium: 'bot',
    campaign: 'organic_leads',
  },
} as const;

export function buildWhatsAppWebsiteUrl(
  path: string,
  options?: { withUtm?: boolean; extraParams?: Record<string, string>; hash?: string }
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(normalizedPath, WHATSAPP_CONFIG.websiteUrl);

  if (options?.extraParams) {
    for (const [key, value] of Object.entries(options.extraParams)) {
      url.searchParams.set(key, value);
    }
  }

  if (options?.withUtm !== false) {
    if (!url.searchParams.has('utm_source')) {
      url.searchParams.set('utm_source', WHATSAPP_CONFIG.utm.source);
    }
    if (!url.searchParams.has('utm_medium')) {
      url.searchParams.set('utm_medium', WHATSAPP_CONFIG.utm.medium);
    }
    if (!url.searchParams.has('utm_campaign')) {
      url.searchParams.set('utm_campaign', WHATSAPP_CONFIG.utm.campaign);
    }
  }

  if (options?.hash) {
    url.hash = options.hash.startsWith('#') ? options.hash : `#${options.hash}`;
  }

  return url.toString();
}
