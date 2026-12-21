import type { InlineKeyboardButton, InlineKeyboardMarkup, SupportedLanguage } from './types.js';
import { getTranslations } from './i18n.js';
import { BOT_CONFIG, buildWebsiteUrl } from './config.js';
import {
  FREE_CONSULTATIONS,
  FREE_TOOLS,
  TELEGRAM_BUSINESS_SERVICES,
  TELEGRAM_CAREER_SERVICES,
  TELEGRAM_COURSES,
  TELEGRAM_EDUCATION_SERVICES,
  ALL_TELEGRAM_SERVICES,
  type TelegramServiceCategory,
  type TelegramServiceRecord,
} from './catalog.js';

export function cb(lang: SupportedLanguage, action: string): string {
  return `l:${lang}:${action}`;
}

export function mainMenuKeyboard(lang: SupportedLanguage): InlineKeyboardMarkup {
  const t = getTranslations(lang).buttons;
  return {
    inline_keyboard: [
      [
        { text: t.career, callback_data: cb(lang, 'career') },
        { text: t.business, callback_data: cb(lang, 'biz') },
      ],
      [
        { text: t.education, callback_data: cb(lang, 'edu') },
        { text: t.tools, callback_data: cb(lang, 'tools') },
      ],
      [
        { text: t.pricing, callback_data: cb(lang, 'pricing') },
        { text: t.packageBuilder, callback_data: cb(lang, 'pkg') },
      ],
      [
        { text: t.consultation, callback_data: cb(lang, 'consult') },
        { text: t.faq, callback_data: cb(lang, 'faq') },
      ],
      [
        { text: t.contact, callback_data: cb(lang, 'contact') },
        { text: t.language, callback_data: cb(lang, 'lang') },
      ],
      [{ text: t.visitWebsite, url: buildWebsiteUrl('/') }],
    ],
  };
}

function backAndMainRow(lang: SupportedLanguage, backAction: string): InlineKeyboardButton[] {
  const t = getTranslations(lang).buttons;
  return [
    { text: t.back, callback_data: cb(lang, backAction) },
    { text: t.mainMenu, callback_data: cb(lang, 'menu') },
  ];
}

export function careerServicesKeyboard(lang: SupportedLanguage): InlineKeyboardMarkup {
  const t = getTranslations(lang).buttons;
  const rows: InlineKeyboardButton[][] = TELEGRAM_CAREER_SERVICES.map((svc) => [
    {
      text: `${svc.name} (${svc.priceTag})`,
      callback_data: cb(lang, `svc:${svc.slug}`),
    },
  ]);
  rows.push([{ text: t.viewAllServices, callback_data: cb(lang, 'all:0') }]);
  rows.push(backAndMainRow(lang, 'menu'));
  return { inline_keyboard: rows };
}

export function businessServicesKeyboard(lang: SupportedLanguage): InlineKeyboardMarkup {
  const t = getTranslations(lang).buttons;
  const rows: InlineKeyboardButton[][] = TELEGRAM_BUSINESS_SERVICES.map((svc) => [
    {
      text: `${svc.name} (${svc.priceTag})`,
      callback_data: cb(lang, `svc:${svc.slug}`),
    },
  ]);
  rows.push([{ text: t.viewAllServices, callback_data: cb(lang, 'all:0') }]);
  rows.push(backAndMainRow(lang, 'menu'));
  return { inline_keyboard: rows };
}

export function educationKeyboard(lang: SupportedLanguage): InlineKeyboardMarkup {
  const rows: InlineKeyboardButton[][] = [];
  for (const course of TELEGRAM_COURSES) {
    rows.push([
      {
        text: `🐍 ${course.title} (${course.fee})`,
        callback_data: cb(lang, `course:${course.slug}`),
      },
    ]);
  }
  for (const svc of TELEGRAM_EDUCATION_SERVICES) {
    rows.push([
      {
        text: `🎓 ${svc.name} (${svc.priceTag})`,
        callback_data: cb(lang, `svc:${svc.slug}`),
      },
    ]);
  }
  rows.push(backAndMainRow(lang, 'menu'));
  return { inline_keyboard: rows };
}

export function allServicesKeyboard(lang: SupportedLanguage, page = 0): InlineKeyboardMarkup {
  const pageSize = 7;
  const totalPages = Math.max(1, Math.ceil(ALL_TELEGRAM_SERVICES.length / pageSize));
  const safePage = Math.max(0, Math.min(page, totalPages - 1));
  const slice = ALL_TELEGRAM_SERVICES.slice(safePage * pageSize, (safePage + 1) * pageSize);

  const rows: InlineKeyboardButton[][] = slice.map((svc) => [
    {
      text: `${svc.telegramCategory === 'business' ? '🌐' : svc.telegramCategory === 'education' ? '🎓' : '💼'} ${svc.name} — ${svc.priceTag}`,
      callback_data: cb(lang, `svc:${svc.slug}`),
    },
  ]);

  const navRow: InlineKeyboardButton[] = [];
  if (safePage > 0) {
    navRow.push({ text: '◀️ Prev', callback_data: cb(lang, `all:${safePage - 1}`) });
  }
  if (safePage < totalPages - 1) {
    navRow.push({ text: `Next (${safePage + 2}/${totalPages}) ▶️`, callback_data: cb(lang, `all:${safePage + 1}`) });
  }
  if (navRow.length > 0) {
    rows.push(navRow);
  }
  rows.push(backAndMainRow(lang, 'menu'));
  return { inline_keyboard: rows };
}

function categoryBackAction(cat: TelegramServiceCategory): string {
  if (cat === 'business') return 'biz';
  if (cat === 'education') return 'edu';
  return 'career';
}

export function serviceDetailKeyboard(
  lang: SupportedLanguage,
  service: TelegramServiceRecord
): InlineKeyboardMarkup {
  const t = getTranslations(lang).buttons;
  return {
    inline_keyboard: [
      [{ text: t.requestService, url: service.requestUrl }],
      [{ text: t.freeConsultation, callback_data: cb(lang, 'consult') }],
      [{ text: t.addToPackage, url: service.packageBuilderUrl }],
      [{ text: t.viewFullDetails, url: service.websiteUrl }],
      backAndMainRow(lang, categoryBackAction(service.telegramCategory)),
    ],
  };
}

export function pricingMenuKeyboard(lang: SupportedLanguage): InlineKeyboardMarkup {
  const t = getTranslations(lang).buttons;
  return {
    inline_keyboard: [
      [
        { text: t.careerPricing, callback_data: cb(lang, 'pr:career') },
        { text: t.businessPricing, callback_data: cb(lang, 'pr:biz') },
      ],
      [
        { text: t.coursePricing, callback_data: cb(lang, 'pr:course') },
        { text: t.packageBuilder, url: buildWebsiteUrl('/custom-package-builder') },
      ],
      [{ text: t.freeConsultation, callback_data: cb(lang, 'consult') }],
      [{ text: t.mainMenu, callback_data: cb(lang, 'menu') }],
    ],
  };
}

export function toolsMenuKeyboard(lang: SupportedLanguage): InlineKeyboardMarkup {
  const rows: InlineKeyboardButton[][] = FREE_TOOLS.map((tool) => [
    { text: `🛠️ ${tool.name}`, callback_data: cb(lang, `tool:${tool.id}`) },
  ]);
  rows.push(backAndMainRow(lang, 'menu'));
  return { inline_keyboard: rows };
}

export function toolDetailKeyboard(
  lang: SupportedLanguage,
  ctaLabel: string,
  url: string
): InlineKeyboardMarkup {
  return {
    inline_keyboard: [
      [{ text: `🚀 ${ctaLabel}`, url }],
      backAndMainRow(lang, 'tools'),
    ],
  };
}

export function courseDetailKeyboard(
  lang: SupportedLanguage,
  slug: string
): InlineKeyboardMarkup {
  const t = getTranslations(lang).buttons;
  const courseUrl = buildWebsiteUrl(`/courses/${slug}`);
  const enrollUrl = buildWebsiteUrl(`/courses/${slug}`, { hash: 'first-batch-interest' });
  const consultUrl = buildWebsiteUrl('/request-service', { extraParams: { service: 'courses' } });
  return {
    inline_keyboard: [
      [
        { text: t.viewSyllabus, callback_data: cb(lang, `csyl:${slug}`) },
        { text: t.viewCourseFee, callback_data: cb(lang, `cfee:${slug}`) },
      ],
      [{ text: t.requestEnrollment, url: enrollUrl }],
      [{ text: t.freeConsultation, url: consultUrl }],
      [{ text: t.viewCourseDetails, url: courseUrl }],
      backAndMainRow(lang, 'edu'),
    ],
  };
}

export function consultationMenuKeyboard(lang: SupportedLanguage): InlineKeyboardMarkup {
  const t = getTranslations(lang).buttons;
  const rows: InlineKeyboardButton[][] = FREE_CONSULTATIONS.map((item) => [
    { text: `🎁 ${item.title}`, callback_data: cb(lang, `con:${item.id}`) },
  ]);
  rows.push([{ text: t.freeConsultation, url: buildWebsiteUrl('/request-service') }]);
  rows.push(backAndMainRow(lang, 'menu'));
  return { inline_keyboard: rows };
}

export function consultationDetailKeyboard(
  lang: SupportedLanguage,
  requestUrl: string,
  moreUrl: string
): InlineKeyboardMarkup {
  const t = getTranslations(lang).buttons;
  return {
    inline_keyboard: [
      [{ text: t.freeConsultation, url: requestUrl }],
      [{ text: t.viewMoreDetails, url: moreUrl }],
      backAndMainRow(lang, 'consult'),
    ],
  };
}

export function packageBuilderKeyboard(lang: SupportedLanguage): InlineKeyboardMarkup {
  const t = getTranslations(lang).buttons;
  return {
    inline_keyboard: [
      [{ text: t.launchPackageBuilder, url: buildWebsiteUrl('/custom-package-builder') }],
      [{ text: t.explorePricing, callback_data: cb(lang, 'pricing') }],
      [{ text: t.freeConsultation, callback_data: cb(lang, 'consult') }],
      [{ text: t.mainMenu, callback_data: cb(lang, 'menu') }],
    ],
  };
}

export function faqMenuKeyboard(lang: SupportedLanguage): InlineKeyboardMarkup {
  const t = getTranslations(lang);
  const rows: InlineKeyboardButton[][] = t.faqs.map((faq) => [
    { text: `❓ ${faq.question}`, callback_data: cb(lang, `f:${faq.id}`) },
  ]);
  rows.push(backAndMainRow(lang, 'menu'));
  return { inline_keyboard: rows };
}

export function faqDetailKeyboard(lang: SupportedLanguage): InlineKeyboardMarkup {
  const t = getTranslations(lang).buttons;
  return {
    inline_keyboard: [
      [{ text: t.submitInquiry, url: buildWebsiteUrl('/request-service') }],
      backAndMainRow(lang, 'faq'),
    ],
  };
}

export function contactKeyboard(lang: SupportedLanguage): InlineKeyboardMarkup {
  const t = getTranslations(lang).buttons;
  const emailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    BOT_CONFIG.email
  )}&su=${encodeURIComponent('SmartScaleTech Telegram Inquiry')}`;
  return {
    inline_keyboard: [
      [{ text: t.submitInquiry, url: buildWebsiteUrl('/request-service') }],
      [{ text: t.freeConsultation, callback_data: cb(lang, 'consult') }],
      [{ text: t.contactEmail, url: emailUrl }],
      [{ text: t.visitWebsite, url: buildWebsiteUrl('/') }],
      [{ text: t.mainMenu, callback_data: cb(lang, 'menu') }],
    ],
  };
}

export function languageKeyboard(): InlineKeyboardMarkup {
  return {
    inline_keyboard: [
      [
        { text: '🇬🇧 English', callback_data: cb('en', 'setlang') },
        { text: 'తెలుగు (Telugu)', callback_data: cb('te', 'setlang') },
        { text: 'हिन्दी (Hindi)', callback_data: cb('hi', 'setlang') },
      ],
      [{ text: '🏠 Main Menu', callback_data: cb('en', 'menu') }],
    ],
  };
}
