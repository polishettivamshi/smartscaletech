# SmartScaleTech Official Telegram Bot (`@SmartScaleTechBot`)

Isolated, zero-dependency, rule-based Telegram Bot integration for **SmartScaleTech** (`https://smartscaletech.vercel.app/`).
No generative AI API, no database, and no modifications to existing website UI, pricing calculations, SEO, routes, or inquiry workflows.

---

## Authoritative Data Sources Reused

- **Studio Services (19):** `src/data/serviceCatalog.ts`
- **Package Estimator Items (18) & Add-ons:** `src/data/bundleCatalog.ts` (`naukri-optimization` and `indeed-optimization` share `naukri-indeed`)
- **Courses:** `src/data/courseCatalog.ts` (`python-development`)
- **Predefined Bundles:** Mirrored from `src/components/home/Pricing.tsx` (0%, 10%, 15%, 20% discount tiers remain authoritative on the website)
- **Free Tools (5):** Mirrored from `src/components/home/FreeToolsSection.tsx` & `src/components/pages/ToolsDirectoryPage.tsx`
- **Free Consultations (4):** Mirrored from `src/components/home/FreeConsultationSection.tsx`
- **FAQs:** Aligned with `src/components/home/FAQ.tsx` and approved service configurations

---

## Service Coverage Report (19 Studio Services / 18 Estimator Items)

| Service Name | Telegram Category | Website Route | Pricing Source | Telegram Navigation |
| --- | --- | --- | --- | --- |
| ATS Resume Writing | career | `/services/resume-writing` | `src/data/bundleCatalog.ts#ats-resume` | Yes |
| LinkedIn Optimization | career | `/services/linkedin-optimization` | `src/data/bundleCatalog.ts#linkedin-opt` | Yes |
| Naukri Profile Optimization | career | `/services/naukri-optimization` | `src/data/bundleCatalog.ts#naukri-indeed` | Yes |
| Indeed Profile Optimization | career | `/services/indeed-optimization` | `src/data/bundleCatalog.ts#naukri-indeed` | Yes |
| 1-on-1 Interview Coaching | career | `/services/interview-coaching` | `src/data/bundleCatalog.ts#interview-coaching` | Yes |
| GitHub & Portfolio Audit | career | `/services/github-audit` | `src/data/bundleCatalog.ts#github-audit` | Yes |
| Cover Letter Mastery | career | `/services/cover-letter` | `src/data/bundleCatalog.ts#cover-letter` | Yes |
| Salary Negotiation Tips | career | `/services/salary-negotiation` | `src/data/bundleCatalog.ts#salary-negotiation` | Yes |
| Personal Portfolios | career | `/services/personal-portfolio` | `src/data/bundleCatalog.ts#portfolio-site` | Yes |
| Web Development | business | `/services/web-development` | `src/data/bundleCatalog.ts#web-development` | Yes |
| UI/UX Design | business | `/services/ui-ux-design` | `src/data/bundleCatalog.ts#ui-ux-design` | Yes |
| AI Integration | business | `/services/ai-integration` | `src/data/bundleCatalog.ts#ai-integration` | Yes |
| API Development & Integration | business | `/services/api-development` | `src/data/bundleCatalog.ts#api-development` | Yes |
| Cloud Deployment & DevOps | business | `/services/cloud-devops` | `src/data/bundleCatalog.ts#cloud-devops` | Yes |
| Digital Marketing (SEO & Growth) | business | `/services/seo-growth` | `src/data/bundleCatalog.ts#seo-growth` | Yes |
| Content Strategy | business | `/services/content-strategy` | `src/data/bundleCatalog.ts#content-strategy` | Yes |
| Ad Campaigns | business | `/services/ad-campaigns` | `src/data/bundleCatalog.ts#ad-campaigns` | Yes |
| Brand Identity | business | `/services/brand-identity` | `src/data/bundleCatalog.ts#brand-identity` | Yes |
| Final Year Projects | education | `/services/final-year-projects` | `src/data/bundleCatalog.ts#final-year-project` | Yes |

Additional Training Program:
- **Python Backend Development** — `src/data/courseCatalog.ts#python-development` (`/courses/python-development`)

---

## Deployment Options (Choose ONE — Never Deploy Both Simultaneously)

### Option A: Isolated Vercel Serverless Webhook (Recommended if plan allows commercial usage)
- Endpoint: `https://smartscaletech.vercel.app/api/telegram/webhook` (`api/telegram/webhook.ts`)
- Live imports from `src/data/*` (zero catalog drift).
- Set server-side environment variables in Vercel Project Settings:
  - `TELEGRAM_BOT_ENABLED=true`
  - `TELEGRAM_BOT_TOKEN=<from BotFather>`
  - `TELEGRAM_WEBHOOK_SECRET=<random 32+ char secret>`
  - `TELEGRAM_WEBHOOK_URL=https://smartscaletech.vercel.app/api/telegram/webhook`

### Option B: Standalone Cloudflare Worker (Free Tier)
- Entrypoint: `telegram/cloudflare-worker.ts`
- Example config: `telegram/wrangler.toml.example` (uses zero Node-only APIs).
- Optional snapshot audit: `node --import tsx scripts/generate-telegram-catalog.mjs`
- Configure secrets via Wrangler:
  ```bash
  cp telegram/wrangler.toml.example telegram/wrangler.toml
  npx wrangler secret put TELEGRAM_BOT_TOKEN
  npx wrangler secret put TELEGRAM_WEBHOOK_SECRET
  npx wrangler deploy
  ```

---

## BotFather Profile & Commands Setup (Run Only After Founder Approval)

- **Username:** `@SmartScaleTechBot`
- **Display Name:** `SmartScaleTech`
- **Description:**
  > Welcome to SmartScaleTech — Your Digital Engineering & Career Growth Partner. Explore our professional services, pricing, offers, free career tools, Python training programs and personalized consultations. Your career and business growth starts here!
- **About Text:**
  > Official SmartScaleTech assistant. Explore services, pricing, free career tools, courses and consultations.

### Commands List (Paste in BotFather `/setcommands`)
```text
start - Welcome to SmartScaleTech
services - Explore all services
career - Explore career solutions
business - Explore business solutions
courses - Explore education and training
tools - Access free career tools
pricing - View services and pricing
offers - Explore current offers
package - Build your custom package
consultation - Request a free consultation
faq - Frequently asked questions
contact - Connect with our team
language - Change your language
website - Visit SmartScaleTech website
help - Get assistance
```

### Opt-In Registration Script
Dry-run is the default — nothing is registered automatically:
```bash
npx tsx scripts/setup-telegram-bot.ts
# After founder approval:
npx tsx scripts/setup-telegram-bot.ts --commands --profile --webhook --confirm-production
# Read-only webhook health check:
npx tsx scripts/setup-telegram-bot.ts --status
```

---

## Disabling or Removing Cleanly

- **Instant disable (zero code edits):** Set `TELEGRAM_BOT_ENABLED=false`.
- **Full removal:** Delete `telegram/`, `api/telegram/`, `scripts/setup-telegram-bot.ts`, `scripts/generate-telegram-catalog.mjs`, and remove the 8-line `/api/telegram/webhook` mount in `server.ts`. No existing website pages or features depend on this module.

---

## Verification

```bash
node --import tsx --test telegram/tests/telegram.test.ts
npm test
npm run lint
npm run build
```
