export const BOT_CONFIG = {
  companyName: 'SmartScaleTech',
  founderName: 'Vamshi Polishetti',
  websiteUrl: 'https://smartscaletech.vercel.app',
  botName: 'SmartScaleTech',
  botUsername: '@SmartScaleTechBot',
  botUrl: 'https://t.me/SmartScaleTechBot',
  email: 'smartscaletechforyou@gmail.com',
  location: 'Hitech City, Hyderabad, Telangana, India',
  brandTheme: 'Cream, Carbon Black and Burnt Orange',
  approvedWebDevTimeline:
    '3–5 working days for standard five-page websites. Advanced websites, custom web applications, AI integrations and API development timelines depend on project scope and complexity.',
  utm: {
    source: 'telegram',
    medium: 'bot',
    campaign: 'organic_leads',
  },
} as const;

export const BOT_PROFILE = {
  username: '@SmartScaleTechBot',
  displayName: 'SmartScaleTech',
  description:
    'Welcome to SmartScaleTech — Your Digital Engineering & Career Growth Partner. Explore our professional services, pricing, offers, free career tools, Python training programs and personalized consultations. Your career and business growth starts here!',
  aboutText:
    'Official SmartScaleTech assistant. Explore services, pricing, free career tools, courses and consultations.',
} as const;

export interface BotCommandDefinition {
  command: string;
  description: string;
}

export const BOT_COMMANDS: readonly BotCommandDefinition[] = [
  { command: 'start', description: 'Welcome to SmartScaleTech' },
  { command: 'services', description: 'Explore all services' },
  { command: 'career', description: 'Explore career solutions' },
  { command: 'business', description: 'Explore business solutions' },
  { command: 'courses', description: 'Explore education and training' },
  { command: 'tools', description: 'Access free career tools' },
  { command: 'pricing', description: 'View services and pricing' },
  { command: 'offers', description: 'Explore current offers' },
  { command: 'package', description: 'Build your custom package' },
  { command: 'consultation', description: 'Request a free consultation' },
  { command: 'faq', description: 'Frequently asked questions' },
  { command: 'contact', description: 'Connect with our team' },
  { command: 'language', description: 'Change your language' },
  { command: 'website', description: 'Visit SmartScaleTech website' },
  { command: 'help', description: 'Get assistance' },
] as const;

export function buildWebsiteUrl(
  path: string,
  options?: { withUtm?: boolean; extraParams?: Record<string, string>; hash?: string }
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(normalizedPath, BOT_CONFIG.websiteUrl);

  if (options?.extraParams) {
    for (const [key, value] of Object.entries(options.extraParams)) {
      url.searchParams.set(key, value);
    }
  }

  if (options?.withUtm !== false) {
    if (!url.searchParams.has('utm_source')) {
      url.searchParams.set('utm_source', BOT_CONFIG.utm.source);
    }
    if (!url.searchParams.has('utm_medium')) {
      url.searchParams.set('utm_medium', BOT_CONFIG.utm.medium);
    }
    if (!url.searchParams.has('utm_campaign')) {
      url.searchParams.set('utm_campaign', BOT_CONFIG.utm.campaign);
    }
  }

  if (options?.hash) {
    url.hash = options.hash.startsWith('#') ? options.hash : `#${options.hash}`;
  }

  return url.toString();
}
