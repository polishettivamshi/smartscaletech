/**
 * Generates an authoritative JSON snapshot of the live SmartScaleTech catalog
 * for auditing or standalone Cloudflare Worker packaging.
 *
 * Run with: node --import tsx scripts/generate-telegram-catalog.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const catalog = await import('../telegram/catalog.ts');
const config = await import('../telegram/config.ts');

const snapshot = {
  generatedAt: new Date().toISOString(),
  bot: config.BOT_CONFIG,
  totalStructuredServices: catalog.TOTAL_STRUCTURED_SERVICE_COUNT,
  totalEstimatorItems: catalog.TELEGRAM_ESTIMATOR_ITEMS.length,
  coverageReport: catalog.getServiceCoverageReport(),
  bundles: catalog.PREDEFINED_BUNDLES,
  discountTiers: catalog.PACKAGE_DISCOUNT_TIERS,
  addons: catalog.TELEGRAM_BUNDLE_ADDONS,
  freeTools: catalog.FREE_TOOLS,
  consultations: catalog.FREE_CONSULTATIONS,
  courses: catalog.TELEGRAM_COURSES.map((c) => ({
    slug: c.slug,
    title: c.title,
    duration: c.duration,
    weeks: c.weeks,
    trainingHours: c.trainingHours,
    fee: c.fee,
    marketFee: c.marketFee,
    discount: c.discount,
    batchSize: c.batchSize,
    schedule: c.schedule,
  })),
};

const outDir = path.resolve(rootDir, 'telegram', 'generated');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.resolve(outDir, 'catalog-snapshot.json');
fs.writeFileSync(outFile, JSON.stringify(snapshot, null, 2), 'utf-8');
console.log(`[telegram-catalog] Wrote snapshot (${snapshot.coverageReport.length} services, ${snapshot.totalEstimatorItems} estimator items) to ${outFile}`);
