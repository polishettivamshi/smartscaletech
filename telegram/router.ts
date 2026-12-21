import type {
  RenderedView,
  SupportedLanguage,
  TelegramCallbackQuery,
  TelegramMessage,
} from './types.js';
import { BOT_CONFIG, buildWebsiteUrl } from './config.js';
import { getLang, getTranslations } from './i18n.js';
import {
  ALL_TELEGRAM_SERVICES,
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
} from './catalog.js';
import {
  allServicesKeyboard,
  businessServicesKeyboard,
  careerServicesKeyboard,
  cb,
  consultationDetailKeyboard,
  consultationMenuKeyboard,
  contactKeyboard,
  courseDetailKeyboard,
  educationKeyboard,
  faqDetailKeyboard,
  faqMenuKeyboard,
  languageKeyboard,
  mainMenuKeyboard,
  packageBuilderKeyboard,
  pricingMenuKeyboard,
  serviceDetailKeyboard,
  toolDetailKeyboard,
  toolsMenuKeyboard,
} from './keyboards.js';
import { escapeHtml, sanitizeIncomingText, truncateTelegramText } from './security.js';

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function renderMainMenu(lang: SupportedLanguage, prefix = ''): RenderedView {
  const t = getTranslations(lang);
  return {
    text: truncateTelegramText(prefix ? `${prefix}\n\n${t.welcome}` : t.welcome),
    replyMarkup: mainMenuKeyboard(lang),
  };
}

export function renderCareerMenu(lang: SupportedLanguage): RenderedView {
  const t = getTranslations(lang);
  return {
    text: t.headings.career,
    replyMarkup: careerServicesKeyboard(lang),
  };
}

export function renderBusinessMenu(lang: SupportedLanguage): RenderedView {
  const t = getTranslations(lang);
  return {
    text: t.headings.business,
    replyMarkup: businessServicesKeyboard(lang),
  };
}

export function renderEducationMenu(lang: SupportedLanguage): RenderedView {
  const t = getTranslations(lang);
  const lines = [
    t.headings.education,
    '',
    '• <b>Python Backend Development</b> — 12 weeks live instructor-led training',
    '• <b>Final Year Projects</b> — B.Tech, M.Tech &amp; MCA builds with code, report &amp; viva prep',
    '',
    '<i>Note: First batch start date for Python Backend Development is pending. Employment or placement is not guaranteed.</i>',
  ];
  return {
    text: lines.join('\n'),
    replyMarkup: educationKeyboard(lang),
  };
}

export function renderAllServicesMenu(lang: SupportedLanguage, page = 0): RenderedView {
  const t = getTranslations(lang);
  return {
    text: t.headings.allServices,
    replyMarkup: allServicesKeyboard(lang, page),
  };
}

export function renderServiceDetail(
  lang: SupportedLanguage,
  service: TelegramServiceRecord
): RenderedView {
  const lines: string[] = [
    `<b>${escapeHtml(service.name)}</b>`,
    escapeHtml(service.shortDesc),
    '',
    '<b>Pricing:</b>',
  ];

  if (service.standardPrice && service.offerPrice) {
    const savings = service.standardPrice - service.offerPrice;
    lines.push(`• Regular price: ${formatInr(service.standardPrice)}`);
    lines.push(`• Current offer price: <b>${formatInr(service.offerPrice)}</b> (save ${formatInr(savings)})`);
  } else {
    lines.push(`• ${escapeHtml(service.priceTag)}`);
  }
  lines.push(`• ${escapeHtml(service.pricingSummary)}`);

  lines.push('', '<b>Deliverables:</b>');
  for (const item of service.deliverables.slice(0, 6)) {
    lines.push(`• <b>${escapeHtml(item.title)}:</b> ${escapeHtml(item.desc)}`);
  }

  lines.push('', '<b>Estimated Delivery:</b>');
  lines.push(escapeHtml(service.estimatedDelivery));

  lines.push('', '<b>Additional Information:</b>');
  lines.push(`• Revisions: ${escapeHtml(service.revisionPolicy)}`);
  lines.push(`• Conditions: ${escapeHtml(service.scopeConditions)}`);

  return {
    text: truncateTelegramText(lines.join('\n')),
    replyMarkup: serviceDetailKeyboard(lang, service),
  };
}

export function renderPricingOverview(lang: SupportedLanguage): RenderedView {
  const t = getTranslations(lang);
  const lines: string[] = [
    t.headings.pricing,
    '',
    '<b>Predefined Bundles:</b>',
  ];

  for (const bundle of PREDEFINED_BUNDLES) {
    lines.push(
      `• <b>${escapeHtml(bundle.name)}</b>${bundle.popular ? ' (Popular)' : ''}: ₹${escapeHtml(bundle.oneTimePrice)} (regular ₹${escapeHtml(bundle.originalSubtotal)} — ${escapeHtml(bundle.bundleNote)})`
    );
  }

  lines.push('', '<b>Custom Package Builder Discount Tiers:</b>');
  for (const tier of PACKAGE_DISCOUNT_TIERS) {
    lines.push(`• ${escapeHtml(tier.items)}: <b>${escapeHtml(tier.rate)}</b>`);
  }

  lines.push('', '<b>Available Add-Ons:</b>');
  for (const addon of TELEGRAM_BUNDLE_ADDONS) {
    lines.push(
      `• ${escapeHtml(addon.name)}: <b>${formatInr(addon.price)}</b> (regular ${formatInr(addon.standardPrice)})`
    );
  }

  lines.push(
    '',
    '<i>Standalone vs. Package Note: Naukri &amp; Indeed have separate service pages and share one combined ₹239 item in the Custom Package Builder (18 estimator items covering all 19 studio services). The website remains the authoritative pricing calculator.</i>'
  );

  return {
    text: truncateTelegramText(lines.join('\n')),
    replyMarkup: pricingMenuKeyboard(lang),
  };
}

export function renderOffersView(lang: SupportedLanguage): RenderedView {
  const t = getTranslations(lang);
  const lines: string[] = [
    t.headings.offers,
    '',
    '<b>Exclusive Startup Launch Offers (Individual Services):</b>',
    '• Career services from <b>₹159</b> (regular ₹199)',
    '• Business services from <b>₹1,599</b> (regular ₹1,999)',
    '• Final Year Projects from <b>₹3,999</b> (regular ₹4,999)',
    '',
    '<b>Predefined Bundles:</b>',
    ...PREDEFINED_BUNDLES.map(
      (b) => `• <b>${escapeHtml(b.name)}:</b> ₹${escapeHtml(b.oneTimePrice)} (${escapeHtml(b.bundleNote)})`
    ),
    '',
    '<b>Multi-Service Discounts (Custom Package Builder):</b>',
    ...PACKAGE_DISCOUNT_TIERS.map((tier) => `• ${escapeHtml(tier.items)}: <b>${escapeHtml(tier.rate)}</b>`),
    '',
    '<i>Offers reflect the current live website catalog. Select Career Pricing, Business Pricing, or Course Pricing below for exact item prices.</i>',
  ];
  return {
    text: truncateTelegramText(lines.join('\n')),
    replyMarkup: pricingMenuKeyboard(lang),
  };
}

export function renderTrackPricing(
  lang: SupportedLanguage,
  track: 'career' | 'business' | 'course'
): RenderedView {
  const lines: string[] = [];
  if (track === 'career') {
    lines.push('💼 <b>Career Solutions Pricing (Startup Launch Offer)</b>', '');
    for (const s of TELEGRAM_CAREER_SERVICES) {
      const priceText =
        s.standardPrice && s.offerPrice
          ? `<b>${formatInr(s.offerPrice)}</b> (regular ${formatInr(s.standardPrice)})`
          : escapeHtml(s.priceTag);
      lines.push(`• <b>${escapeHtml(s.name)}:</b> ${priceText}`);
    }
    lines.push(
      '',
      '<i>Naukri &amp; Indeed Optimization share one combined ₹239 selectable item inside the Custom Package Builder.</i>'
    );
  } else if (track === 'business') {
    lines.push('🌐 <b>Business Solutions Pricing (Startup Launch Offer)</b>', '');
    for (const s of TELEGRAM_BUSINESS_SERVICES) {
      const priceText =
        s.standardPrice && s.offerPrice
          ? `<b>${formatInr(s.offerPrice)}</b> (regular ${formatInr(s.standardPrice)})`
          : escapeHtml(s.priceTag);
      lines.push(`• <b>${escapeHtml(s.name)}:</b> ${priceText}`);
    }
    lines.push(
      '',
      '<i>Business Web fixed 5-page bundle is ₹4,999 (regular ₹5,498). Custom Web/SaaS starts from ₹7,999.</i>'
    );
  } else {
    lines.push('🎓 <b>Course &amp; Academic Pricing</b>', '');
    for (const c of TELEGRAM_COURSES) {
      lines.push(
        `• <b>${escapeHtml(c.title)}:</b> ${escapeHtml(c.fee)} (market fee ${escapeHtml(c.marketFee)} · ${escapeHtml(c.discount)}) — ${escapeHtml(c.duration)}, ${escapeHtml(c.batchSize)}`
      );
    }
    const fyp = TELEGRAM_SERVICES_BY_SLUG.get('final-year-projects');
    if (fyp?.standardPrice && fyp?.offerPrice) {
      lines.push(
        `• <b>${escapeHtml(fyp.name)}:</b> From <b>${formatInr(fyp.offerPrice)}</b> (regular ${formatInr(fyp.standardPrice)})`
      );
    }
    lines.push('', '<i>First batch start date for Python Backend Development is pending.</i>');
  }

  return {
    text: truncateTelegramText(lines.join('\n')),
    replyMarkup: pricingMenuKeyboard(lang),
  };
}

export function renderToolsMenu(lang: SupportedLanguage): RenderedView {
  const t = getTranslations(lang);
  return {
    text: t.headings.tools,
    replyMarkup: toolsMenuKeyboard(lang),
  };
}

export function renderToolDetail(lang: SupportedLanguage, toolId: string): RenderedView {
  const tool = FREE_TOOLS.find((item) => item.id === toolId) ?? FREE_TOOLS[0];
  const lines = [
    `🛠️ <b>${escapeHtml(tool.name)}</b>`,
    `<i>${escapeHtml(tool.tag)}</i>`,
    '',
    escapeHtml(tool.description),
    '',
    '<b>Highlights:</b>',
    ...tool.benefits.map((b) => `• ${escapeHtml(b)}`),
  ];
  if (tool.disclaimer) {
    lines.push('', `ℹ️ <i>${escapeHtml(tool.disclaimer)}</i>`);
  }
  return {
    text: truncateTelegramText(lines.join('\n')),
    replyMarkup: toolDetailKeyboard(lang, tool.ctaLabel, tool.url),
  };
}

export function renderCourseDetail(lang: SupportedLanguage, slug: string): RenderedView {
  const course = TELEGRAM_COURSES.find((c) => c.slug === slug) ?? TELEGRAM_COURSES[0];
  const lines = [
    `🐍 <b>${escapeHtml(course.title)}</b>`,
    `<i>${escapeHtml(course.subtitle)}</i>`,
    '',
    escapeHtml(course.summary),
    '',
    `• <b>Duration:</b> ${escapeHtml(course.duration)} (${course.weeks} weeks · ${course.trainingHours} planned hours)`,
    `• <b>Format:</b> ${escapeHtml(course.trainingMode)}`,
    `• <b>Schedule:</b> ${escapeHtml(course.schedule)}`,
    `• <b>Batch size:</b> ${escapeHtml(course.batchSize)}`,
    `• <b>Fee:</b> ${escapeHtml(course.fee)} (market fee ${escapeHtml(course.marketFee)} · ${escapeHtml(course.discount)})`,
    `• <b>Trainer:</b> ${escapeHtml(BOT_CONFIG.founderName)} (Backend Engineer — Python / FastAPI)`,
    '• <b>Batch status:</b> First batch start date pending',
    '',
    '<b>Guided Projects:</b>',
    ...course.projects.map((p) => `• <b>${escapeHtml(p.title)}</b> (${escapeHtml(p.stack)})`),
    '',
    '<b>Includes:</b>',
    ...course.included.map((item) => `• ${escapeHtml(item)}`),
    '',
    `<i>Scope: ${escapeHtml(course.scopeNote)}</i>`,
    `<i>Note: ${escapeHtml(course.careerNote)}</i>`,
  ];
  return {
    text: truncateTelegramText(lines.join('\n')),
    replyMarkup: courseDetailKeyboard(lang, course.slug),
  };
}

export function renderCourseSyllabus(lang: SupportedLanguage, slug: string): RenderedView {
  const course = TELEGRAM_COURSES.find((c) => c.slug === slug) ?? TELEGRAM_COURSES[0];
  const lines = [
    `📚 <b>${escapeHtml(course.title)} — Syllabus (${course.weeks} Weeks)</b>`,
    '',
  ];
  for (const month of course.months) {
    lines.push(`<b>${escapeHtml(month.title)}</b>`);
    lines.push(`<i>${escapeHtml(month.outcome)}</i>`);
    for (const week of month.weeks) {
      lines.push(`• <b>${escapeHtml(week.title)}:</b> ${escapeHtml(week.focus)}`);
    }
    lines.push('');
  }
  lines.push(`<i>Note: ${escapeHtml(course.careerNote)}</i>`);
  return {
    text: truncateTelegramText(lines.join('\n')),
    replyMarkup: courseDetailKeyboard(lang, course.slug),
  };
}

export function renderCourseFee(lang: SupportedLanguage, slug: string): RenderedView {
  const course = TELEGRAM_COURSES.find((c) => c.slug === slug) ?? TELEGRAM_COURSES[0];
  const lines = [
    `💰 <b>${escapeHtml(course.title)} — Program Fee</b>`,
    '',
    `• Planned Program Fee: <b>${escapeHtml(course.fee)}</b>`,
    `• Market Fee Reference: ${escapeHtml(course.marketFee)}`,
    `• Current Difference: <b>${escapeHtml(course.discount)}</b>`,
    `• Planned Batch Size: ${escapeHtml(course.batchSize)}`,
    `• Training Duration: ${escapeHtml(course.duration)} (${course.weeks} weeks · ${course.trainingHours} planned hours)`,
    '',
    '<b>Enrollment Process:</b>',
    '1. Review the syllabus and brochure on the official course page.',
    '2. Submit the first-batch interest form on the website.',
    '3. Receive batch schedule confirmation when dates are finalized.',
    '',
    '<i>First batch start date is pending. Employment or placement is not guaranteed.</i>',
  ];
  return {
    text: truncateTelegramText(lines.join('\n')),
    replyMarkup: courseDetailKeyboard(lang, course.slug),
  };
}

export function renderConsultationMenu(lang: SupportedLanguage): RenderedView {
  const t = getTranslations(lang);
  const lines = [
    t.headings.consultation,
    '',
    t.consultationScopeNote,
    '',
    'Select an option below for full details:',
  ];
  return {
    text: lines.join('\n'),
    replyMarkup: consultationMenuKeyboard(lang),
  };
}

export function renderConsultationDetail(lang: SupportedLanguage, id: string): RenderedView {
  const item = FREE_CONSULTATIONS.find((c) => c.id === id) ?? FREE_CONSULTATIONS[0];
  const t = getTranslations(lang);
  const lines = [
    `🎁 <b>${escapeHtml(item.title)}</b>`,
    `<i>For: ${escapeHtml(item.audience)}</i>`,
    '',
    escapeHtml(item.description),
    '',
    `✅ <b>Included for free:</b> ${escapeHtml(item.freeIncluded)}`,
    `💼 <b>Outside free scope:</b> ${escapeHtml(item.paidScope)}`,
    '',
    t.consultationScopeNote,
  ];
  return {
    text: truncateTelegramText(lines.join('\n')),
    replyMarkup: consultationDetailKeyboard(
      lang,
      item.requestUrl,
      buildWebsiteUrl(item.primaryPath)
    ),
  };
}

export function renderPackageBuilder(lang: SupportedLanguage): RenderedView {
  const t = getTranslations(lang);
  return {
    text: t.packageBuilderText,
    replyMarkup: packageBuilderKeyboard(lang),
  };
}

export function renderFaqMenu(lang: SupportedLanguage): RenderedView {
  const t = getTranslations(lang);
  return {
    text: t.headings.faq,
    replyMarkup: faqMenuKeyboard(lang),
  };
}

export function renderFaqDetail(lang: SupportedLanguage, faqId: string): RenderedView {
  const t = getTranslations(lang);
  const faq = t.faqs.find((item) => item.id === faqId) ?? t.faqs[0];
  return {
    text: `❓ <b>${escapeHtml(faq.question)}</b>\n\n${escapeHtml(faq.answer)}`,
    replyMarkup: faqDetailKeyboard(lang),
  };
}

export function renderContact(lang: SupportedLanguage): RenderedView {
  const t = getTranslations(lang);
  return {
    text: t.contactHeader,
    replyMarkup: contactKeyboard(lang),
  };
}

export function renderLanguageMenu(): RenderedView {
  return {
    text: getTranslations('en').languageTitle,
    replyMarkup: languageKeyboard(),
  };
}

export function renderHelp(lang: SupportedLanguage): RenderedView {
  const t = getTranslations(lang);
  return {
    text: t.helpText,
    replyMarkup: mainMenuKeyboard(lang),
  };
}

export function renderWebsiteView(lang: SupportedLanguage): RenderedView {
  const t = getTranslations(lang).buttons;
  return {
    text:
      `🌐 <b>Visit ${BOT_CONFIG.companyName}</b>\n\n` +
      'Explore all 19 studio services, free career tools, Python training program, and inquiry forms on our official website.',
    replyMarkup: {
      inline_keyboard: [
        [{ text: t.visitWebsite, url: buildWebsiteUrl('/') }],
        [{ text: t.mainMenu, callback_data: cb(lang, 'menu') }],
      ],
    },
  };
}

export function handleCommand(commandRaw: string, lang: SupportedLanguage): RenderedView {
  const cmd = commandRaw.toLowerCase().replace(/^\/+/, '').split('@')[0];
  switch (cmd) {
    case 'start':
      return renderMainMenu(lang);
    case 'services':
      return renderAllServicesMenu(lang, 0);
    case 'career':
      return renderCareerMenu(lang);
    case 'business':
      return renderBusinessMenu(lang);
    case 'courses':
      return renderEducationMenu(lang);
    case 'tools':
      return renderToolsMenu(lang);
    case 'pricing':
      return renderPricingOverview(lang);
    case 'offers':
      return renderOffersView(lang);
    case 'package':
      return renderPackageBuilder(lang);
    case 'consultation':
      return renderConsultationMenu(lang);
    case 'faq':
      return renderFaqMenu(lang);
    case 'contact':
      return renderContact(lang);
    case 'language':
      return renderLanguageMenu();
    case 'website':
      return renderWebsiteView(lang);
    case 'help':
      return renderHelp(lang);
    default: {
      const t = getTranslations(lang);
      return {
        text: t.unknownFallback,
        replyMarkup: mainMenuKeyboard(lang),
      };
    }
  }
}

export function handleTextMessage(rawText: string, lang: SupportedLanguage): RenderedView {
  const text = sanitizeIncomingText(rawText, 400);
  if (!text) {
    return renderMainMenu(lang);
  }
  if (text.startsWith('/')) {
    return handleCommand(text.split(/\s+/)[0], lang);
  }

  const q = text.toLowerCase();

  // Privacy guard if user pastes email or phone number
  if (/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text) || /\+?\d[\d\s-]{8,}\d/.test(text)) {
    const t = getTranslations(lang);
    return {
      text: t.privacyUploadNotice,
      replyMarkup: {
        inline_keyboard: [
          [{ text: t.buttons.submitInquiry, url: buildWebsiteUrl('/request-service') }],
          [{ text: t.buttons.tools, callback_data: cb(lang, 'tools') }],
          [{ text: t.buttons.mainMenu, callback_data: cb(lang, 'menu') }],
        ],
      },
    };
  }

  // Greetings
  if (/^(hi|hello|hey|namaste|namaskaram|good\s+(morning|afternoon|evening)|hola)\b/i.test(q)) {
    return renderMainMenu(lang);
  }

  // Language shortcuts
  if (q.includes('telugu') || q.includes('తెలుగు')) {
    return renderMainMenu('te', getTranslations('te').languageUpdated);
  }
  if (q.includes('hindi') || q.includes('हिन्दी') || q.includes('हिंदी')) {
    return renderMainMenu('hi', getTranslations('hi').languageUpdated);
  }
  if (q.includes('language') || q.includes('english')) {
    return renderLanguageMenu();
  }

  // Exact service / topic routing
  if (q.includes('ats') || q.includes('matcher') || q.includes('job description')) {
    return renderToolDetail(lang, 'ats-checker');
  }
  if (q.includes('resume')) {
    const svc = TELEGRAM_SERVICES_BY_SLUG.get('resume-writing');
    return svc ? renderServiceDetail(lang, svc) : renderCareerMenu(lang);
  }
  if (q.includes('headline')) {
    return renderToolDetail(lang, 'linkedin-headline');
  }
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
  if (q.includes('tool')) {
    return renderToolsMenu(lang);
  }
  if (q.includes('job') || q.includes('career')) {
    return renderCareerMenu(lang);
  }
  if (q.includes('faq') || q.includes('question')) {
    return renderFaqMenu(lang);
  }
  if (q.includes('contact') || q.includes('email') || q.includes('team') || q.includes('founder')) {
    return renderContact(lang);
  }
  if (q.includes('help')) {
    return renderHelp(lang);
  }

  // Fallback for unrecognized input
  const t = getTranslations(lang);
  return {
    text: t.unknownFallback,
    replyMarkup: mainMenuKeyboard(lang),
  };
}

export function handleIncomingMessage(message: TelegramMessage): RenderedView {
  const userLang = getLang(message.from?.language_code?.slice(0, 2));

  // Do not accept resumes/documents/photos/contacts directly inside Telegram
  if (message.document || message.photo || message.contact) {
    const t = getTranslations(userLang);
    return {
      text: t.privacyUploadNotice,
      replyMarkup: {
        inline_keyboard: [
          [{ text: t.buttons.tools, callback_data: cb(userLang, 'tools') }],
          [{ text: t.buttons.submitInquiry, url: buildWebsiteUrl('/request-service') }],
          [{ text: t.buttons.mainMenu, callback_data: cb(userLang, 'menu') }],
        ],
      },
    };
  }

  return handleTextMessage(message.text ?? '', userLang);
}

export function handleCallbackData(data: string): {
  view: RenderedView;
  answerText?: string;
} {
  // Format: l:<lang>:<action>
  const parts = data.split(':');
  const lang: SupportedLanguage = parts[0] === 'l' ? getLang(parts[1]) : 'en';
  const action = parts[0] === 'l' ? parts.slice(2).join(':') : data;

  if (action === 'menu') return { view: renderMainMenu(lang) };
  if (action === 'setlang') {
    const updated = getTranslations(lang).languageUpdated;
    return {
      view: renderMainMenu(lang, updated),
      answerText: `Language: ${getTranslations(lang).langName}`,
    };
  }
  if (action === 'lang') return { view: renderLanguageMenu() };
  if (action === 'career') return { view: renderCareerMenu(lang) };
  if (action === 'biz') return { view: renderBusinessMenu(lang) };
  if (action === 'edu') return { view: renderEducationMenu(lang) };
  if (action.startsWith('all:')) {
    const page = Number.parseInt(action.slice(4), 10) || 0;
    return { view: renderAllServicesMenu(lang, page) };
  }
  if (action.startsWith('svc:')) {
    const slug = action.slice(4);
    const service = TELEGRAM_SERVICES_BY_SLUG.get(slug);
    if (service) return { view: renderServiceDetail(lang, service) };
    return { view: renderAllServicesMenu(lang, 0) };
  }
  if (action === 'tools') return { view: renderToolsMenu(lang) };
  if (action.startsWith('tool:')) {
    return { view: renderToolDetail(lang, action.slice(5)) };
  }
  if (action === 'pricing') return { view: renderPricingOverview(lang) };
  if (action === 'offers') return { view: renderOffersView(lang) };
  if (action === 'pr:career') return { view: renderTrackPricing(lang, 'career') };
  if (action === 'pr:biz') return { view: renderTrackPricing(lang, 'business') };
  if (action === 'pr:course') return { view: renderTrackPricing(lang, 'course') };
  if (action === 'pkg') return { view: renderPackageBuilder(lang) };
  if (action === 'consult') return { view: renderConsultationMenu(lang) };
  if (action.startsWith('con:')) {
    return { view: renderConsultationDetail(lang, action.slice(4)) };
  }
  if (action.startsWith('course:')) {
    return { view: renderCourseDetail(lang, action.slice(7)) };
  }
  if (action.startsWith('csyl:')) {
    return { view: renderCourseSyllabus(lang, action.slice(5)) };
  }
  if (action.startsWith('cfee:')) {
    return { view: renderCourseFee(lang, action.slice(5)) };
  }
  if (action === 'faq') return { view: renderFaqMenu(lang) };
  if (action.startsWith('f:')) {
    return { view: renderFaqDetail(lang, action.slice(2)) };
  }
  if (action === 'contact') return { view: renderContact(lang) };
  if (action === 'help') return { view: renderHelp(lang) };

  const t = getTranslations(lang);
  return {
    view: {
      text: t.unknownFallback,
      replyMarkup: mainMenuKeyboard(lang),
    },
  };
}

export function resolveCallbackQuery(callbackQuery: TelegramCallbackQuery): {
  view: RenderedView;
  answerText?: string;
} {
  return handleCallbackData(sanitizeIncomingText(callbackQuery.data ?? 'l:en:menu', 64));
}

export { ALL_TELEGRAM_SERVICES };
