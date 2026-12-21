import {
  ALL_STRUCTURED_SERVICES,
  BUSINESS_SERVICES_LIST,
  CAREER_SERVICES_LIST,
  type StructuredServiceEntry,
} from '../src/data/serviceCatalog.js';
import {
  BUNDLE_ADDONS,
  SERVICE_CATALOG,
  type CatalogService,
} from '../src/data/bundleCatalog.js';
import { COURSE_CATALOG, type Course } from '../src/data/courseCatalog.js';
import { BOT_CONFIG, buildWebsiteUrl } from './config.js';

export type TelegramServiceCategory = 'career' | 'business' | 'education';

export interface TelegramServiceRecord {
  slug: string;
  name: string;
  telegramCategory: TelegramServiceCategory;
  shortDesc: string;
  canonicalPath: string;
  websiteUrl: string;
  requestUrl: string;
  packageBuilderUrl: string;
  offerServiceId?: string;
  standardPrice?: number;
  offerPrice?: number;
  priceTag: string;
  pricingSummary: string;
  deliverables: Array<{ title: string; desc: string }>;
  estimatedDelivery: string;
  revisionPolicy: string;
  scopeConditions: string;
  pricingSource: string;
}

export interface TelegramBundleRecord {
  id: string;
  name: string;
  scope: string;
  originalSubtotal: string;
  oneTimePrice: string;
  bundleNote: string;
  turnaround: string;
  revisions: string;
  limitation: string;
  features: string[];
  popular: boolean;
}

export interface TelegramToolRecord {
  id: string;
  name: string;
  tag: string;
  description: string;
  benefits: string[];
  ctaLabel: string;
  path: string;
  url: string;
  disclaimer?: string;
}

export interface TelegramConsultationRecord {
  id: string;
  title: string;
  audience: string;
  description: string;
  freeIncluded: string;
  paidScope: string;
  primaryLabel: string;
  primaryPath: string;
  requestUrl: string;
}

const CATALOG_BY_ID = new Map<string, CatalogService>(
  SERVICE_CATALOG.map((item) => [item.id, item])
);

const REVISION_POLICY_BY_SLUG: Record<string, string> = {
  'resume-writing': 'Unlimited revisions until you are interview-ready.',
  'linkedin-optimization': 'Unlimited revisions until you are satisfied; zero password access needed.',
  'naukri-optimization': 'Delivered ready-to-paste with checklist and review support; zero password access needed.',
  'indeed-optimization': 'Delivered ready-to-paste with checklist and review support; zero password access needed.',
  'cover-letter': 'Includes one quick refinement round.',
  'interview-coaching': '2 scheduled 1-on-1 sessions (45 minutes each · 90 minutes total) with written feedback report and answer frameworks.',
  'salary-negotiation': '30-minute 1-on-1 strategy session plus custom counter-offer scripts.',
  'github-audit': 'Delivered as clean Markdown files and pinned-repo recommendations; zero password access needed.',
  'personal-portfolio': 'Iterative review rounds included with full source code ownership.',
  'final-year-projects': 'Milestone reviews, documentation, deployment walkthrough, and 1-on-1 viva prep.',
  'web-development': 'Milestone reviews and staging walkthrough with full source code ownership.',
  'ui-ux-design': 'Iterative design refinement through each phase.',
  'ai-integration': 'Milestone reviews with server-side key safety and fallback testing.',
  'api-development': 'Contract review, validation checks, and integration testing walkthrough.',
  'cloud-devops': 'Deployment verification and handover runbook inside your own accounts.',
  'seo-growth': 'Technical audit review, schema validation, and sitemap submission check.',
  'content-strategy': 'Collaborative wording review until messaging is accurate.',
  'ad-campaigns': 'Campaign setup inside your own Google/Meta ad accounts with full billing visibility.',
  'brand-identity': 'Collaborative concept review with vector SVG and PNG handover.',
};

const SCOPE_CONDITIONS_BY_SLUG: Record<string, string> = {
  'web-development':
    'Starting price covers custom scoping; Business Web fixed 5-page bundle is ₹4,999. Domain registration (if purchased) is billed separately.',
  'ad-campaigns':
    'Setup fee covers campaign structure, copy, and tracking. Ad spend is billed directly by Google or Meta in your own account.',
  'naukri-optimization':
    'Naukri & Indeed Optimization have separate service pages and share one combined ₹239 selectable item inside the Custom Package Builder.',
  'indeed-optimization':
    'Indeed & Naukri Optimization have separate service pages and share one combined ₹239 selectable item inside the Custom Package Builder.',
  'final-year-projects':
    'Final pricing depends on branch, complexity, stack, and deadline. No guaranteed grades or placement claims.',
  'seo-growth':
    'No ethical agency can guarantee a #1 Google rank. We implement clean technical SEO foundations.',
  'interview-coaching':
    '1 Technical Interview + 1 HR Interview, 45 minutes per session (2 scheduled sessions · 90 minutes total). No job placement guarantee.',
  'personal-portfolio':
    'Custom domain registration fees (if purchased) are billed directly to the registrar.',
};

function resolveCategory(entry: StructuredServiceEntry): TelegramServiceCategory {
  if (entry.slug === 'final-year-projects') return 'education';
  return entry.vertical === 'business' ? 'business' : 'career';
}

function buildServiceRecord(entry: StructuredServiceEntry): TelegramServiceRecord {
  const bundleItem = entry.offerServiceId ? CATALOG_BY_ID.get(entry.offerServiceId) : undefined;
  const estimatedDelivery =
    entry.slug === 'web-development'
      ? BOT_CONFIG.approvedWebDevTimeline
      : bundleItem?.turnaround ?? 'Confirmed during scope review';

  return {
    slug: entry.slug,
    name: entry.name,
    telegramCategory: resolveCategory(entry),
    shortDesc: entry.shortDesc,
    canonicalPath: entry.canonicalPath,
    websiteUrl: buildWebsiteUrl(entry.canonicalPath),
    requestUrl: buildWebsiteUrl('/request-service', { extraParams: { service: entry.slug } }),
    packageBuilderUrl: buildWebsiteUrl('/custom-package-builder'),
    offerServiceId: entry.offerServiceId,
    standardPrice: bundleItem?.standardPrice,
    offerPrice: bundleItem?.price,
    priceTag: entry.priceTag,
    pricingSummary: entry.pricingSummary,
    deliverables: entry.deliverables.map((d) => ({ title: d.title, desc: d.desc })),
    estimatedDelivery,
    revisionPolicy:
      REVISION_POLICY_BY_SLUG[entry.slug] ?? 'Scope, review rounds, and delivery details confirmed before kickoff.',
    scopeConditions:
      SCOPE_CONDITIONS_BY_SLUG[entry.slug] ??
      'Delivered password-free / with full ownership where applicable. Scope confirmed upfront.',
    pricingSource: bundleItem
      ? `src/data/bundleCatalog.ts#${bundleItem.id}`
      : `src/data/serviceCatalog.ts#${entry.slug}`,
  };
}

export const TELEGRAM_CAREER_SERVICES: TelegramServiceRecord[] = CAREER_SERVICES_LIST.filter(
  (s) => s.slug !== 'final-year-projects'
).map(buildServiceRecord);

export const TELEGRAM_BUSINESS_SERVICES: TelegramServiceRecord[] =
  BUSINESS_SERVICES_LIST.map(buildServiceRecord);

export const TELEGRAM_EDUCATION_SERVICES: TelegramServiceRecord[] = CAREER_SERVICES_LIST.filter(
  (s) => s.slug === 'final-year-projects'
).map(buildServiceRecord);

export const ALL_TELEGRAM_SERVICES: TelegramServiceRecord[] = [
  ...TELEGRAM_CAREER_SERVICES,
  ...TELEGRAM_BUSINESS_SERVICES,
  ...TELEGRAM_EDUCATION_SERVICES,
];

export const TELEGRAM_SERVICES_BY_SLUG = new Map<string, TelegramServiceRecord>(
  ALL_TELEGRAM_SERVICES.map((service) => [service.slug, service])
);

export const TELEGRAM_ESTIMATOR_ITEMS = SERVICE_CATALOG;
export const TELEGRAM_BUNDLE_ADDONS = BUNDLE_ADDONS;
export const TELEGRAM_COURSES: Course[] = COURSE_CATALOG;
export const TOTAL_STRUCTURED_SERVICE_COUNT = Object.keys(ALL_STRUCTURED_SERVICES).length;

/**
 * Mirrors authoritative predefined bundles from src/components/home/Pricing.tsx
 * without modifying Pricing.tsx or re-implementing bundle discount calculations.
 */
export const PREDEFINED_BUNDLES: readonly TelegramBundleRecord[] = [
  {
    id: 'career-starter',
    name: 'Career Starter',
    scope: 'Resume, LinkedIn & Job Portals',
    originalSubtotal: '1,046',
    oneTimePrice: '899',
    bundleNote: '14% Bundle Savings · Save ₹147',
    turnaround: '24–48 hrs first draft (revisions included)',
    revisions: 'Unlimited revisions until interview-ready',
    limitation: 'Covers 1 target role track; password-free copy handover.',
    features: [
      'Role-Specific ATS Resume (Word + PDF)',
      'LinkedIn Profile & Headline Rewrite',
      'Naukri & Indeed Keyword Setup',
      'GitHub Profile README & Structure',
      'Direct 1-on-1 Founder Support',
    ],
    popular: false,
  },
  {
    id: 'portfolio-launch',
    name: 'Portfolio Launch',
    scope: 'Website + Career Branding Bundle',
    originalSubtotal: '2,246',
    oneTimePrice: '1,999',
    bundleNote: '11% Bundle Savings · Save ₹247',
    turnaround: '3–7 days (scoped before kickoff)',
    revisions: 'Iterative review rounds included',
    limitation: 'Custom domain fee (if purchased) is billed directly to registrar.',
    features: [
      'Custom Responsive Portfolio Website',
      'Full ATS Resume Writing Included',
      'LinkedIn & GitHub Bio & Repo Setup',
      'Free Cloud Deployment Setup (₹0/mo Hosting)',
      'Google SEO & Schema Structured Data',
      'Full Source Code Handover & Walkthrough',
    ],
    popular: true,
  },
  {
    id: 'business-web',
    name: 'Business Web',
    scope: '5-Page Company Website & SEO',
    originalSubtotal: '5,498',
    oneTimePrice: '4,999',
    bundleNote: '9% Bundle Savings · Save ₹499',
    turnaround: BOT_CONFIG.approvedWebDevTimeline,
    revisions: 'Milestone reviews + 30 days post-launch support',
    limitation: 'Fixed 5-page informational scope; complex apps & SaaS scoped separately.',
    features: [
      'Up to 5 Custom Designed Responsive Pages',
      'WhatsApp Lead Capture & Inquiry Forms',
      'Google Search Console & Schema Setup',
      'Performance & Mobile-First Engineering',
      'Edge Cloud Hosting Setup (Zero Monthly Lock-in)',
      '30 Days Post-Launch Support & Maintenance',
    ],
    popular: false,
  },
] as const;

export const PACKAGE_DISCOUNT_TIERS = [
  { items: '1 item', rate: '0% discount' },
  { items: '2 distinct items', rate: '10% discount' },
  { items: '3–4 distinct items', rate: '15% discount' },
  { items: '5+ distinct items', rate: '20% discount' },
] as const;

/**
 * Mirrors the 5 existing free tools from FreeToolsSection.tsx and ToolsDirectoryPage.tsx.
 */
export const FREE_TOOLS: readonly TelegramToolRecord[] = [
  {
    id: 'ats-checker',
    name: 'ATS Resume Checker',
    tag: 'Free · Browser-Side',
    description:
      'Analyze your resume for keyword coverage, standard sections, measurable achievements and potential improvement opportunities.',
    benefits: [
      'Free Resume Check (no account required)',
      'Role-based diagnostic across 79 benchmark roles',
      'Keyword coverage & STAR metrics feedback',
      'Practical improvement recommendations',
    ],
    ctaLabel: 'Launch ATS Checker',
    path: '/free-ats-resume-checker',
    url: buildWebsiteUrl('/free-ats-resume-checker'),
    disclaimer:
      'Diagnostic scores are internal heuristic estimates — not actual employer ATS scores or hiring guarantees. Please do not upload resumes directly inside Telegram.',
  },
  {
    id: 'jd-matcher',
    name: 'Resume & Job Description Matcher',
    tag: 'Free · Keyword Audit',
    description:
      'Compare your resume with a target job description to identify relevant keywords and potential skill alignment gaps.',
    benefits: [
      'Paste any live Job Description alongside your resume',
      'Spot missing technical skills and role keywords',
      'Review skill alignment gaps before applying',
    ],
    ctaLabel: 'Launch Resume Matcher',
    path: '/free-ats-resume-checker',
    url: buildWebsiteUrl('/free-ats-resume-checker'),
    disclaimer:
      'Open the tool and switch to the Job Description match tab. Scores are internal estimates, not employer ATS scores or hiring guarantees. Do not upload resumes in Telegram.',
  },
  {
    id: 'linkedin-headline',
    name: 'LinkedIn Headline Generator',
    tag: 'Free · 220-Char Ready',
    description:
      'Generate professional LinkedIn headline suggestions based on your career profile and target role.',
    benefits: [
      'Recruiter-searchable headlines under 220 characters',
      'Matching About section starter tailored to your stack',
      'Useful for both LinkedIn and Naukri profiles',
    ],
    ctaLabel: 'Generate LinkedIn Headline',
    path: '/linkedin-headline-generator',
    url: buildWebsiteUrl('/linkedin-headline-generator'),
  },
  {
    id: 'readiness-audit',
    name: 'Job Readiness Audit',
    tag: 'Free · 6 Checkpoints',
    description:
      'Evaluate your career preparation and identify areas that may require improvement before applying for jobs.',
    benefits: [
      '60-second 6-checkpoint diagnostic',
      'Covers ATS health, LinkedIn, Naukri, GitHub & interviews',
      'Actionable priority checklist before applying',
    ],
    ctaLabel: 'Start Job Readiness Audit',
    path: '/job-readiness-audit',
    url: buildWebsiteUrl('/job-readiness-audit'),
  },
  {
    id: 'package-builder',
    name: 'Custom Package Builder',
    tag: 'Free Estimator · 10–20% Off',
    description:
      'Create a personalized package by selecting services that match your requirements and budget.',
    benefits: [
      'Mix and match 18 items covering all 19 studio services',
      'Live add-ons and automatic 10% / 15% / 20% discount calculation',
      'Direct inquiry and quotation breakdown',
    ],
    ctaLabel: 'Build Your Package',
    path: '/custom-package-builder',
    url: buildWebsiteUrl('/custom-package-builder'),
  },
] as const;

/**
 * Mirrors the 4 existing consultation options from src/components/home/FreeConsultationSection.tsx.
 */
export const FREE_CONSULTATIONS: readonly TelegramConsultationRecord[] = [
  {
    id: 'resume-review',
    title: 'Free Initial Resume Review',
    audience: 'Career Seekers',
    description:
      'Quick diagnostic feedback on ATS readability, section layout, and keyword alignment before you decide on a rewrite.',
    freeIncluded: 'High-level ATS readability, section structure, and keyword pointers.',
    paidScope: 'Full ATS resume rewrite in Word + PDF is a scoped paid service (from ₹239).',
    primaryLabel: 'Run Free ATS Check',
    primaryPath: '/free-ats-resume-checker',
    requestUrl: buildWebsiteUrl('/request-service', { extraParams: { service: 'resume-writing' } }),
  },
  {
    id: 'linkedin-audit',
    title: 'Free LinkedIn Profile Audit',
    audience: 'Professionals',
    description:
      'High-level pointers on headline clarity, recruiter searchability, and summary positioning tailored to your target role.',
    freeIncluded: 'High-level pointers on headline clarity and recruiter search positioning.',
    paidScope: 'Full LinkedIn profile rewrite & custom banner is a scoped paid service (from ₹319).',
    primaryLabel: 'Try Headline Generator',
    primaryPath: '/linkedin-headline-generator',
    requestUrl: buildWebsiteUrl('/request-service', { extraParams: { service: 'linkedin-optimization' } }),
  },
  {
    id: 'website-consult',
    title: 'Free Business Website Consultation',
    audience: 'Businesses & Startups',
    description:
      'Clarify page scope, recommended stack, mobile layout priorities, and transparent INR budget before development begins.',
    freeIncluded: 'Initial page scope review, stack direction, and transparent INR estimate.',
    paidScope: 'UI/UX design, website engineering, SEO setup, and deployment are scoped paid engagements.',
    primaryLabel: 'Share Project Brief',
    primaryPath: '/request-service?service=web-development',
    requestUrl: buildWebsiteUrl('/request-service', { extraParams: { service: 'web-development' } }),
  },
  {
    id: 'ai-consult',
    title: 'Free AI Automation Consultation',
    audience: 'Founders & Teams',
    description:
      'Identify practical workflows where assistants, API integrations, or process automation reduce manual effort.',
    freeIncluded: 'Initial workflow review to identify practical automation opportunities.',
    paidScope: 'Custom AI integrations, API development, and deployment are scoped paid engagements.',
    primaryLabel: 'Discuss AI Scope',
    primaryPath: '/request-service?service=ai-integration',
    requestUrl: buildWebsiteUrl('/request-service', { extraParams: { service: 'ai-integration' } }),
  },
] as const;

export function getServiceCoverageReport(): Array<{
  name: string;
  slug: string;
  telegramCategory: TelegramServiceCategory;
  websiteRoute: string;
  pricingSource: string;
  offerServiceId: string;
  availableInTelegram: boolean;
}> {
  return ALL_TELEGRAM_SERVICES.map((s) => ({
    name: s.name,
    slug: s.slug,
    telegramCategory: s.telegramCategory,
    websiteRoute: s.canonicalPath,
    pricingSource: s.pricingSource,
    offerServiceId: s.offerServiceId ?? 'custom',
    availableInTelegram: true,
  }));
}
