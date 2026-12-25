import {
  FREE_CONSULTATIONS,
  FREE_TOOLS,
  PACKAGE_DISCOUNT_TIERS,
  PREDEFINED_BUNDLES,
  TELEGRAM_BUNDLE_ADDONS,
  TELEGRAM_BUSINESS_SERVICES,
  TELEGRAM_CAREER_SERVICES,
  TELEGRAM_COURSES,
  TELEGRAM_SERVICES_BY_SLUG,
  type TelegramServiceRecord,
} from '../telegram/catalog.js';
import { getLang, getTranslations } from '../telegram/i18n.js';
import { WHATSAPP_CONFIG, buildWhatsAppWebsiteUrl } from './config.js';
import {
  clampBody,
  htmlToWhatsApp,
  normalizeButtons,
  normalizeSections,
  stripFormatting,
  truncateChars,
} from './formatter.js';
import { sanitizeIncomingText } from './security.js';
import type {
  SupportedLanguage,
  WhatsAppIncomingMessage,
  WhatsAppOutgoingMessage,
} from './types.js';

const FOOTER = 'SmartScaleTech · Replies use free 24h window';

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function aid(lang: SupportedLanguage, action: string): string {
  return `l:${lang}:${action}`;
}

function toWhatsAppUrl(url: string): string {
  return url.replace(/utm_source=telegram\b/g, 'utm_source=whatsapp');
}

function shortMenuLabel(lang: SupportedLanguage, key: 'mainMenu' | 'pricing' | 'back' | 'tools'): string {
  const labels: Record<SupportedLanguage, Record<typeof key, string>> = {
    en: { mainMenu: 'Main Menu', pricing: 'Pricing & Offers', back: 'Back', tools: 'Free Tools' },
    te: { mainMenu: 'ప్రధాన మెను', pricing: 'ధరలు & ఆఫర్లు', back: 'వెనుకకు', tools: 'ఉచిత టూల్స్' },
    hi: { mainMenu: 'मुख्य मेनू', pricing: 'कीमतें व ऑफ़र', back: 'वापस', tools: 'मुफ्त टूल्स' },
  };
  return labels[lang][key];
}

export function renderMainMenu(lang: SupportedLanguage, prefix = ''): WhatsAppOutgoingMessage {
  const t = getTranslations(lang);
  const bodyRaw = prefix
    ? `${htmlToWhatsApp(prefix)}\n\n${htmlToWhatsApp(t.welcome)}`
    : htmlToWhatsApp(t.welcome);

  return {
    type: 'list',
    header: 'SmartScaleTech',
    body: clampBody(bodyRaw, WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttonLabel: lang === 'te' ? 'మెను చూడండి' : lang === 'hi' ? 'मेनू खोलें' : 'Explore Menu',
    sections: normalizeSections([
      {
        title: lang === 'te' ? 'సేవలు' : lang === 'hi' ? 'सेवाएं' : 'Services',
        rows: [
          {
            id: aid(lang, 'career'),
            title: stripFormatting(t.buttons.career),
            description: 'ATS Resume, LinkedIn, Naukri, Interviews & Portfolio',
          },
          {
            id: aid(lang, 'biz'),
            title: stripFormatting(t.buttons.business),
            description: 'Websites, UI/UX, AI, APIs, DevOps, SEO & Branding',
          },
          {
            id: aid(lang, 'edu'),
            title: stripFormatting(t.buttons.education),
            description: 'Python Backend Course & Final Year Projects',
          },
          {
            id: aid(lang, 'tools'),
            title: stripFormatting(t.buttons.tools),
            description: '5 free career & pricing tools on our website',
          },
        ],
      },
      {
        title: lang === 'te' ? 'ధరలు & సహాయం' : lang === 'hi' ? 'कीमतें व मदद' : 'Pricing & Help',
        rows: [
          {
            id: aid(lang, 'pricing'),
            title: stripFormatting(t.buttons.pricing),
            description: 'Bundles, startup offers & item pricing in INR',
          },
          {
            id: aid(lang, 'pkg'),
            title: stripFormatting(t.buttons.packageBuilder),
            description: 'Pick 2+ services for 10%–20% automatic discount',
          },
          {
            id: aid(lang, 'consult'),
            title: stripFormatting(t.buttons.consultation),
            description: '4 free initial review & scope consultations',
          },
          {
            id: aid(lang, 'faq'),
            title: 'FAQ',
            description: 'Common questions about pricing, timelines & scope',
          },
          {
            id: aid(lang, 'contact'),
            title: stripFormatting(t.buttons.contact),
            description: 'Email, website inquiry form & founder details',
          },
          {
            id: aid(lang, 'lang'),
            title: 'Language / భాష / भाषा',
            description: 'Switch between English, Telugu & Hindi',
          },
        ],
      },
    ]),
  };
}

export function renderCareerMenu(lang: SupportedLanguage): WhatsAppOutgoingMessage {
  const t = getTranslations(lang);
  return {
    type: 'list',
    header: 'Career Solutions',
    body: clampBody(htmlToWhatsApp(t.headings.career), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttonLabel: 'Select Service',
    sections: normalizeSections([
      {
        title: 'Career Services (8)',
        rows: TELEGRAM_CAREER_SERVICES.map((svc) => ({
          id: aid(lang, `svc:${svc.slug}`),
          title: svc.name,
          description:
            svc.standardPrice && svc.offerPrice
              ? `${formatInr(svc.offerPrice)} (reg. ${formatInr(svc.standardPrice)})`
              : svc.priceTag,
        })),
      },
      {
        title: 'Navigation',
        rows: [
          {
            id: aid(lang, 'menu'),
            title: shortMenuLabel(lang, 'mainMenu'),
            description: 'Return to all SmartScaleTech options',
          },
        ],
      },
    ]),
  };
}

export function renderBusinessMenu(lang: SupportedLanguage): WhatsAppOutgoingMessage {
  const t = getTranslations(lang);
  return {
    type: 'list',
    header: 'Business Solutions',
    body: clampBody(htmlToWhatsApp(t.headings.business), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttonLabel: 'Select Service',
    sections: normalizeSections([
      {
        title: 'Business Services (9)',
        rows: TELEGRAM_BUSINESS_SERVICES.map((svc) => ({
          id: aid(lang, `svc:${svc.slug}`),
          title: svc.name,
          description:
            svc.standardPrice && svc.offerPrice
              ? `${formatInr(svc.offerPrice)} (reg. ${formatInr(svc.standardPrice)})`
              : svc.priceTag,
        })),
      },
      {
        title: 'Navigation',
        rows: [
          {
            id: aid(lang, 'menu'),
            title: shortMenuLabel(lang, 'mainMenu'),
            description: 'Return to all SmartScaleTech options',
          },
        ],
      },
    ]),
  };
}

export function renderEducationMenu(lang: SupportedLanguage): WhatsAppOutgoingMessage {
  const t = getTranslations(lang);
  const body = [
    htmlToWhatsApp(t.headings.education),
    '',
    '• *Python Backend Development* — 12 weeks live instructor-led training (INR 30,000)',
    '• *Final Year Projects* — B.Tech, M.Tech & MCA builds from ₹3,999',
    '',
    '_First batch start date for Python Backend Development is pending. Employment or placement is not guaranteed._',
  ].join('\n');

  return {
    type: 'buttons',
    header: 'Education & Training',
    body: clampBody(body, WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, 'course:python-development'), title: 'Python Course' },
      { id: aid(lang, 'svc:final-year-projects'), title: 'Final Year Proj.' },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function renderServiceDetail(
  lang: SupportedLanguage,
  service: TelegramServiceRecord
): WhatsAppOutgoingMessage {
  const lines: string[] = [`*${service.name}*`, service.shortDesc, '', '*Pricing:*'];
  if (service.standardPrice && service.offerPrice) {
    const savings = service.standardPrice - service.offerPrice;
    lines.push(
      `• Offer: *${formatInr(service.offerPrice)}* (regular ${formatInr(service.standardPrice)}, save ${formatInr(savings)})`
    );
  } else {
    lines.push(`• ${service.priceTag}`);
  }
  lines.push(`• ${service.pricingSummary}`);

  lines.push('', '*Highlights:*');
  for (const item of service.deliverables.slice(0, 3)) {
    lines.push(`• *${item.title}:* ${truncateChars(item.desc, 95)}`);
  }

  lines.push('', `*Delivery:* ${service.estimatedDelivery}`);
  lines.push('', `Details: ${toWhatsAppUrl(service.websiteUrl)}`);
  lines.push(`Request: ${toWhatsAppUrl(service.requestUrl)}`);

  const backAction =
    service.telegramCategory === 'business'
      ? 'biz'
      : service.telegramCategory === 'education'
        ? 'edu'
        : 'career';

  return {
    type: 'buttons',
    body: clampBody(lines.join('\n'), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, backAction), title: shortMenuLabel(lang, 'back') },
      { id: aid(lang, 'pricing'), title: shortMenuLabel(lang, 'pricing') },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function renderPricingOverview(lang: SupportedLanguage): WhatsAppOutgoingMessage {
  const lines: string[] = [
    '*Pricing & Startup Launch Offers*',
    '',
    '*Bundles:*',
    ...PREDEFINED_BUNDLES.map(
      (b) =>
        `• *${b.name}${b.popular ? ' (Popular)' : ''}:* ₹${b.oneTimePrice} (reg. ₹${b.originalSubtotal})`
    ),
    '',
    '*Custom Package Discounts:*',
    ...PACKAGE_DISCOUNT_TIERS.map((tier) => `• ${tier.items}: *${tier.rate}*`),
    '',
    '*Add-Ons:*',
    ...TELEGRAM_BUNDLE_ADDONS.map(
      (a) => `• ${a.name}: *${formatInr(a.price)}*`
    ),
    '',
    `Estimator: ${buildWhatsAppWebsiteUrl('/custom-package-builder')}`,
  ];

  return {
    type: 'buttons',
    header: 'Pricing & Offers',
    body: clampBody(lines.join('\n'), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, 'pr:career'), title: 'Career Prices' },
      { id: aid(lang, 'pr:biz'), title: 'Business Prices' },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function renderOffersView(lang: SupportedLanguage): WhatsAppOutgoingMessage {
  const lines: string[] = [
    '*Current Offers & Bundle Discounts*',
    '',
    '• Career services from *₹159* (reg. ₹199)',
    '• Business services from *₹1,599* (reg. ₹1,999)',
    '• Final Year Projects from *₹3,999* (reg. ₹4,999)',
    '',
    ...PREDEFINED_BUNDLES.map((b) => `• *${b.name}:* ₹${b.oneTimePrice} (${b.bundleNote})`),
    '',
    ...PACKAGE_DISCOUNT_TIERS.map((tier) => `• ${tier.items}: *${tier.rate}*`),
    '',
    `Build yours: ${buildWhatsAppWebsiteUrl('/custom-package-builder')}`,
  ];

  return {
    type: 'buttons',
    header: 'Startup Launch Offers',
    body: clampBody(lines.join('\n'), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, 'pr:career'), title: 'Career Prices' },
      { id: aid(lang, 'pr:biz'), title: 'Business Prices' },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function renderTrackPricing(
  lang: SupportedLanguage,
  track: 'career' | 'business' | 'course'
): WhatsAppOutgoingMessage {
  const lines: string[] = [];
  if (track === 'career') {
    lines.push('*Career Solutions Pricing*', '');
    for (const s of TELEGRAM_CAREER_SERVICES) {
      const priceText =
        s.standardPrice && s.offerPrice
          ? `*${formatInr(s.offerPrice)}* (reg. ${formatInr(s.standardPrice)})`
          : s.priceTag;
      lines.push(`• ${s.name}: ${priceText}`);
    }
    lines.push('', '_Naukri & Indeed share one combined ₹239 item in the estimator._');
  } else if (track === 'business') {
    lines.push('*Business Solutions Pricing*', '');
    for (const s of TELEGRAM_BUSINESS_SERVICES) {
      const priceText =
        s.standardPrice && s.offerPrice
          ? `*${formatInr(s.offerPrice)}* (reg. ${formatInr(s.standardPrice)})`
          : s.priceTag;
      lines.push(`• ${s.name}: ${priceText}`);
    }
    lines.push('', '_Fixed 5-page Business Web bundle is ₹4,999._');
  } else {
    lines.push('*Course & Academic Pricing*', '');
    for (const c of TELEGRAM_COURSES) {
      lines.push(`• *${c.title}:* ${c.fee} (market fee ${c.marketFee} · ${c.discount})`);
    }
    const fyp = TELEGRAM_SERVICES_BY_SLUG.get('final-year-projects');
    if (fyp?.standardPrice && fyp?.offerPrice) {
      lines.push(`• *${fyp.name}:* From *${formatInr(fyp.offerPrice)}*`);
    }
  }
  lines.push('', `Estimator: ${buildWhatsAppWebsiteUrl('/custom-package-builder')}`);

  return {
    type: 'buttons',
    body: clampBody(lines.join('\n'), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, 'pricing'), title: shortMenuLabel(lang, 'back') },
      { id: aid(lang, 'contact'), title: 'Contact Team' },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function renderToolsMenu(lang: SupportedLanguage): WhatsAppOutgoingMessage {
  const t = getTranslations(lang);
  return {
    type: 'list',
    header: 'Free Career Tools (5)',
    body: clampBody(htmlToWhatsApp(t.headings.tools), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttonLabel: 'Choose Tool',
    sections: normalizeSections([
      {
        title: 'Free Website Tools',
        rows: FREE_TOOLS.map((tool) => ({
          id: aid(lang, `tool:${tool.id}`),
          title: tool.name,
          description: tool.tag,
        })),
      },
      {
        title: 'Navigation',
        rows: [
          {
            id: aid(lang, 'menu'),
            title: shortMenuLabel(lang, 'mainMenu'),
            description: 'Return to main menu',
          },
        ],
      },
    ]),
  };
}

export function renderToolDetail(lang: SupportedLanguage, toolId: string): WhatsAppOutgoingMessage {
  const tool = FREE_TOOLS.find((item) => item.id === toolId) ?? FREE_TOOLS[0];
  const lines = [
    `*${tool.name}*`,
    `_${tool.tag}_`,
    '',
    tool.description,
    '',
    ...tool.benefits.slice(0, 3).map((b) => `• ${b}`),
    '',
    `Open tool: ${toWhatsAppUrl(tool.url)}`,
  ];
  if (tool.disclaimer) {
    lines.push('', `_${tool.disclaimer.replace(/\bTelegram\b/g, 'WhatsApp')}_`);
  }

  return {
    type: 'buttons',
    body: clampBody(lines.join('\n'), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, 'tools'), title: shortMenuLabel(lang, 'tools') },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function renderCourseDetail(lang: SupportedLanguage, slug: string): WhatsAppOutgoingMessage {
  const course = TELEGRAM_COURSES.find((c) => c.slug === slug) ?? TELEGRAM_COURSES[0];
  const lines = [
    `*${course.title}*`,
    `_${course.subtitle}_`,
    '',
    `• *Duration:* ${course.duration} (${course.weeks} weeks · ${course.trainingHours} hrs)`,
    `• *Format:* ${course.trainingMode}`,
    `• *Fee:* ${course.fee} (market fee ${course.marketFee} · ${course.discount})`,
    `• *Trainer:* ${WHATSAPP_CONFIG.founderName}`,
    '• *Batch status:* First batch start date pending',
    '',
    `Course page: ${buildWhatsAppWebsiteUrl(`/courses/${course.slug}`)}`,
    '_Employment or placement is not guaranteed._',
  ];

  return {
    type: 'buttons',
    header: 'Python Backend Course',
    body: clampBody(lines.join('\n'), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, `csyl:${course.slug}`), title: 'View Syllabus' },
      { id: aid(lang, `cfee:${course.slug}`), title: 'Fee & Batch' },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function renderCourseSyllabus(lang: SupportedLanguage, slug: string): WhatsAppOutgoingMessage {
  const course = TELEGRAM_COURSES.find((c) => c.slug === slug) ?? TELEGRAM_COURSES[0];
  const lines = [
    `*${course.title} — ${course.weeks}-Week Syllabus*`,
    '',
    ...course.months.map((month) => `• *${month.title}:* ${month.outcome}`),
    '',
    `Full week-by-week syllabus & brochure: ${buildWhatsAppWebsiteUrl(`/courses/${course.slug}`)}`,
  ];

  return {
    type: 'buttons',
    body: clampBody(lines.join('\n'), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, `course:${course.slug}`), title: shortMenuLabel(lang, 'back') },
      { id: aid(lang, `cfee:${course.slug}`), title: 'Fee & Batch' },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function renderCourseFee(lang: SupportedLanguage, slug: string): WhatsAppOutgoingMessage {
  const course = TELEGRAM_COURSES.find((c) => c.slug === slug) ?? TELEGRAM_COURSES[0];
  const lines = [
    `*${course.title} — Program Fee*`,
    '',
    `• Planned Fee: *${course.fee}* (market fee ${course.marketFee} · ${course.discount})`,
    `• Batch Size: ${course.batchSize}`,
    `• Duration: ${course.duration} (${course.weeks} weeks)`,
    '',
    '1. Review syllabus & brochure on the course page.',
    '2. Register first-batch interest on the website.',
    `Link: ${buildWhatsAppWebsiteUrl(`/courses/${course.slug}`)}`,
    '',
    '_First batch start date pending. No placement guarantee._',
  ];

  return {
    type: 'buttons',
    body: clampBody(lines.join('\n'), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, `course:${course.slug}`), title: shortMenuLabel(lang, 'back') },
      { id: aid(lang, 'contact'), title: 'Contact Team' },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function renderConsultationMenu(lang: SupportedLanguage): WhatsAppOutgoingMessage {
  const t = getTranslations(lang);
  return {
    type: 'list',
    header: 'Free Consultations (4)',
    body: clampBody(
      `${htmlToWhatsApp(t.headings.consultation)}\n\n${htmlToWhatsApp(t.consultationScopeNote)}`,
      WHATSAPP_CONFIG.maxInteractiveBodyLength
    ),
    footer: FOOTER,
    buttonLabel: 'Select Option',
    sections: normalizeSections([
      {
        title: 'Free Initial Options',
        rows: FREE_CONSULTATIONS.map((item) => ({
          id: aid(lang, `con:${item.id}`),
          title: item.title,
          description: item.audience,
        })),
      },
      {
        title: 'Navigation',
        rows: [
          {
            id: aid(lang, 'menu'),
            title: shortMenuLabel(lang, 'mainMenu'),
            description: 'Return to main menu',
          },
        ],
      },
    ]),
  };
}

export function renderConsultationDetail(lang: SupportedLanguage, id: string): WhatsAppOutgoingMessage {
  const item = FREE_CONSULTATIONS.find((c) => c.id === id) ?? FREE_CONSULTATIONS[0];
  const lines = [
    `*${item.title}*`,
    `_For: ${item.audience}_`,
    '',
    item.description,
    '',
    `• *Included free:* ${item.freeIncluded}`,
    `• *Paid scope:* ${item.paidScope}`,
    '',
    `Request: ${toWhatsAppUrl(item.requestUrl)}`,
  ];

  return {
    type: 'buttons',
    body: clampBody(lines.join('\n'), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, 'consult'), title: shortMenuLabel(lang, 'back') },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function renderPackageBuilder(lang: SupportedLanguage): WhatsAppOutgoingMessage {
  const t = getTranslations(lang);
  const body = `${htmlToWhatsApp(t.packageBuilderText)}\n\nBuild your package: ${buildWhatsAppWebsiteUrl('/custom-package-builder')}`;
  return {
    type: 'buttons',
    header: 'Custom Package Builder',
    body: clampBody(body, WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, 'pricing'), title: shortMenuLabel(lang, 'pricing') },
      { id: aid(lang, 'contact'), title: 'Contact Team' },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function renderFaqMenu(lang: SupportedLanguage): WhatsAppOutgoingMessage {
  const t = getTranslations(lang);
  return {
    type: 'list',
    header: 'FAQ',
    body: clampBody(htmlToWhatsApp(t.headings.faq), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttonLabel: 'Select Question',
    sections: normalizeSections([
      {
        title: 'Common Questions',
        rows: t.faqs.slice(0, 9).map((faq) => ({
          id: aid(lang, `f:${faq.id}`),
          title: faq.question,
        })),
      },
      {
        title: 'Navigation',
        rows: [
          {
            id: aid(lang, 'menu'),
            title: shortMenuLabel(lang, 'mainMenu'),
            description: 'Return to main menu',
          },
        ],
      },
    ]),
  };
}

export function renderFaqDetail(lang: SupportedLanguage, faqId: string): WhatsAppOutgoingMessage {
  const t = getTranslations(lang);
  const faq = t.faqs.find((item) => item.id === faqId) ?? t.faqs[0];
  return {
    type: 'buttons',
    body: clampBody(`*${faq.question}*\n\n${htmlToWhatsApp(faq.answer)}`, WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, 'faq'), title: shortMenuLabel(lang, 'back') },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function renderContact(lang: SupportedLanguage): WhatsAppOutgoingMessage {
  const lines = [
    `*${WHATSAPP_CONFIG.companyName}*`,
    'Digital Engineering & Career Studio',
    '',
    `Founder: ${WHATSAPP_CONFIG.founderName}`,
    `Location: ${WHATSAPP_CONFIG.location}`,
    `Email: ${WHATSAPP_CONFIG.email}`,
    `Website: ${buildWhatsAppWebsiteUrl('/')}`,
    `Inquiry Form: ${buildWhatsAppWebsiteUrl('/request-service')}`,
  ];
  return {
    type: 'buttons',
    header: 'Connect with Our Team',
    body: clampBody(lines.join('\n'), WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, 'consult'), title: 'Free Consult' },
      { id: aid(lang, 'pricing'), title: shortMenuLabel(lang, 'pricing') },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function renderLanguageMenu(): WhatsAppOutgoingMessage {
  return {
    type: 'buttons',
    header: 'Choose Language',
    body: 'Choose your preferred language / భాషను ఎంచుకోండి / भाषा चुनें:',
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: 'l:en:setlang', title: 'English' },
      { id: 'l:te:setlang', title: 'తెలుగు (Telugu)' },
      { id: 'l:hi:setlang', title: 'हिन्दी (Hindi)' },
    ]),
  };
}

export function renderPrivacyNotice(lang: SupportedLanguage): WhatsAppOutgoingMessage {
  const t = getTranslations(lang);
  const body =
    `${htmlToWhatsApp(t.privacyUploadNotice)}\n\n` +
    `Free ATS Checker: ${buildWhatsAppWebsiteUrl('/free-ats-resume-checker')}\n` +
    `Inquiry Form: ${buildWhatsAppWebsiteUrl('/request-service')}`;

  return {
    type: 'buttons',
    header: 'Privacy Reminder',
    body: clampBody(body, WHATSAPP_CONFIG.maxInteractiveBodyLength),
    footer: FOOTER,
    buttons: normalizeButtons([
      { id: aid(lang, 'tools'), title: shortMenuLabel(lang, 'tools') },
      { id: aid(lang, 'menu'), title: shortMenuLabel(lang, 'mainMenu') },
    ]),
  };
}

export function handleWhatsAppAction(data: string): WhatsAppOutgoingMessage {
  const parts = data.split(':');
  const lang: SupportedLanguage = parts[0] === 'l' ? getLang(parts[1]) : 'en';
  const action = parts[0] === 'l' ? parts.slice(2).join(':') : data;

  if (action === 'menu') return renderMainMenu(lang);
  if (action === 'setlang') {
    return renderMainMenu(lang, getTranslations(lang).languageUpdated);
  }
  if (action === 'lang') return renderLanguageMenu();
  if (action === 'career') return renderCareerMenu(lang);
  if (action === 'biz') return renderBusinessMenu(lang);
  if (action === 'edu') return renderEducationMenu(lang);
  if (action.startsWith('svc:')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get(action.slice(4));
    if (svc) return renderServiceDetail(lang, svc);
    return renderMainMenu(lang);
  }
  if (action === 'tools') return renderToolsMenu(lang);
  if (action.startsWith('tool:')) return renderToolDetail(lang, action.slice(5));
  if (action === 'pricing') return renderPricingOverview(lang);
  if (action === 'offers') return renderOffersView(lang);
  if (action === 'pr:career') return renderTrackPricing(lang, 'career');
  if (action === 'pr:biz') return renderTrackPricing(lang, 'business');
  if (action === 'pr:course') return renderTrackPricing(lang, 'course');
  if (action === 'pkg') return renderPackageBuilder(lang);
  if (action === 'consult') return renderConsultationMenu(lang);
  if (action.startsWith('con:')) return renderConsultationDetail(lang, action.slice(4));
  if (action.startsWith('course:')) return renderCourseDetail(lang, action.slice(7));
  if (action.startsWith('csyl:')) return renderCourseSyllabus(lang, action.slice(5));
  if (action.startsWith('cfee:')) return renderCourseFee(lang, action.slice(5));
  if (action === 'faq') return renderFaqMenu(lang);
  if (action.startsWith('f:')) return renderFaqDetail(lang, action.slice(2));
  if (action === 'contact') return renderContact(lang);

  return renderMainMenu(lang, getTranslations(lang).unknownFallback);
}

export function handleWhatsAppText(rawText: string, lang: SupportedLanguage = 'en'): WhatsAppOutgoingMessage {
  const text = sanitizeIncomingText(rawText, 400);
  if (!text) return renderMainMenu(lang);

  // Privacy guard if user pastes email or phone number
  if (/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text) || /\+?\d[\d\s-]{8,}\d/.test(text)) {
    return renderPrivacyNotice(lang);
  }

  const q = text.toLowerCase().replace(/^\/+/, '');

  if (/^(hi|hello|hey|menu|start|namaste|namaskaram|good\s+(morning|afternoon|evening)|hola)\b/i.test(q)) {
    return renderMainMenu(lang);
  }
  if (q.includes('telugu') || q.includes('తెలుగు')) {
    return renderMainMenu('te', getTranslations('te').languageUpdated);
  }
  if (q.includes('hindi') || q.includes('हिन्दी') || q.includes('हिंदी')) {
    return renderMainMenu('hi', getTranslations('hi').languageUpdated);
  }
  if (q.includes('language') || q.includes('english')) {
    return renderLanguageMenu();
  }
  if (q.includes('ats') || q.includes('matcher') || q.includes('job description')) {
    return renderToolDetail(lang, 'ats-checker');
  }
  if (q.includes('resume')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('resume-writing');
    return svc ? renderServiceDetail(lang, svc) : renderCareerMenu(lang);
  }
  if (q.includes('headline')) return renderToolDetail(lang, 'linkedin-headline');
  if (q.includes('linkedin')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('linkedin-optimization');
    return svc ? renderServiceDetail(lang, svc) : renderCareerMenu(lang);
  }
  if (q.includes('naukri')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('naukri-optimization');
    return svc ? renderServiceDetail(lang, svc) : renderCareerMenu(lang);
  }
  if (q.includes('indeed')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('indeed-optimization');
    return svc ? renderServiceDetail(lang, svc) : renderCareerMenu(lang);
  }
  if (q.includes('interview')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('interview-coaching');
    return svc ? renderServiceDetail(lang, svc) : renderCareerMenu(lang);
  }
  if (q.includes('salary')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('salary-negotiation');
    return svc ? renderServiceDetail(lang, svc) : renderCareerMenu(lang);
  }
  if (q.includes('github')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('github-audit');
    return svc ? renderServiceDetail(lang, svc) : renderCareerMenu(lang);
  }
  if (q.includes('cover letter')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('cover-letter');
    return svc ? renderServiceDetail(lang, svc) : renderCareerMenu(lang);
  }
  if (q.includes('portfolio')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('personal-portfolio');
    return svc ? renderServiceDetail(lang, svc) : renderCareerMenu(lang);
  }
  if (q.includes('final year') || q.includes('b.tech') || q.includes('m.tech') || q.includes('mca')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('final-year-projects');
    return svc ? renderServiceDetail(lang, svc) : renderEducationMenu(lang);
  }
  if (q.includes('python') || q.includes('course') || q.includes('courses') || q.includes('training')) {
    return renderCourseDetail(lang, 'python-development');
  }
  if (/\bai\b/i.test(q) || q.includes('automation') || q.includes('chatbot')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('ai-integration');
    return svc ? renderServiceDetail(lang, svc) : renderBusinessMenu(lang);
  }
  if (q.includes('website') || q.includes('web dev') || q.includes('software')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('web-development');
    return svc ? renderServiceDetail(lang, svc) : renderBusinessMenu(lang);
  }
  if (q.includes('ui/ux') || q.includes('ui ') || q.includes('ux ') || q.includes('design')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('ui-ux-design');
    return svc ? renderServiceDetail(lang, svc) : renderBusinessMenu(lang);
  }
  if (/\bapi\b/i.test(q)) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('api-development');
    return svc ? renderServiceDetail(lang, svc) : renderBusinessMenu(lang);
  }
  if (q.includes('cloud') || q.includes('devops') || q.includes('docker')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('cloud-devops');
    return svc ? renderServiceDetail(lang, svc) : renderBusinessMenu(lang);
  }
  if (q.includes('seo') || q.includes('marketing')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('seo-growth');
    return svc ? renderServiceDetail(lang, svc) : renderBusinessMenu(lang);
  }
  if (q.includes('brand') || q.includes('logo')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('brand-identity');
    return svc ? renderServiceDetail(lang, svc) : renderBusinessMenu(lang);
  }
  if (q.includes('offer') || q.includes('offers') || q.includes('discount')) {
    return renderOffersView(lang);
  }
  if (q.includes('pricing') || q.includes('price') || q.includes('cost') || q.includes('fee')) {
    return renderPricingOverview(lang);
  }
  if (q.includes('package') || q.includes('bundle')) {
    return renderPackageBuilder(lang);
  }
  if (q.includes('consultation') || q.includes('consult') || q.includes('review') || q.includes('audit')) {
    return renderConsultationMenu(lang);
  }
  if (q.includes('tool')) return renderToolsMenu(lang);
  if (q.includes('job') || q.includes('career')) return renderCareerMenu(lang);
  if (q.includes('business') || q.includes('service')) return renderBusinessMenu(lang);
  if (q.includes('faq') || q.includes('question')) return renderFaqMenu(lang);
  if (q.includes('contact') || q.includes('email') || q.includes('team') || q.includes('founder')) {
    return renderContact(lang);
  }
  if (q.includes('help')) return renderMainMenu(lang);

  return renderMainMenu(lang, getTranslations(lang).unknownFallback);
}

export function routeWhatsAppMessage(message: WhatsAppIncomingMessage): WhatsAppOutgoingMessage {
  if (
    message.type === 'document' ||
    message.type === 'image' ||
    message.type === 'audio' ||
    message.type === 'video' ||
    message.type === 'contacts' ||
    message.type === 'location'
  ) {
    return renderPrivacyNotice('en');
  }

  if (message.type === 'interactive') {
    const actionId =
      message.interactive?.button_reply?.id ?? message.interactive?.list_reply?.id ?? 'l:en:menu';
    return handleWhatsAppAction(sanitizeIncomingText(actionId, 128));
  }

  if (message.type === 'button' && message.button?.payload) {
    return handleWhatsAppAction(sanitizeIncomingText(message.button.payload, 128));
  }

  return handleWhatsAppText(message.text?.body ?? '', 'en');
}
