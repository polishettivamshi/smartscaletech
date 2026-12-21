/**
 * Opt-in Telegram Bot setup helper for @SmartScaleTechBot.
 *
 * SAFETY: Runs in DRY-RUN mode by default and never registers production commands,
 * profile metadata, or webhooks unless --confirm-production is explicitly supplied.
 *
 * Usage:
 *   npx tsx scripts/setup-telegram-bot.ts                  # Dry run (prints payloads only)
 *   npx tsx scripts/setup-telegram-bot.ts --commands --confirm-production
 *   npx tsx scripts/setup-telegram-bot.ts --profile --confirm-production
 *   npx tsx scripts/setup-telegram-bot.ts --webhook --confirm-production
 *   npx tsx scripts/setup-telegram-bot.ts --status         # Read-only getWebhookInfo check
 */
import dotenv from 'dotenv';
import { BOT_COMMANDS, BOT_PROFILE } from '../telegram/config.js';
import {
  getWebhookInfo,
  setMyCommands,
  setMyDescription,
  setMyName,
  setMyShortDescription,
  setWebhook,
} from '../telegram/api.js';

dotenv.config();

const args = new Set(process.argv.slice(2));
const confirmed = args.has('--confirm-production');
const wantStatus = args.has('--status');
const wantCommands = args.has('--commands');
const wantProfile = args.has('--profile');
const wantWebhook = args.has('--webhook');
const hasMutatingFlag = wantCommands || wantProfile || wantWebhook;

async function main() {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim() ?? '';
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim() ?? '';
  const webhookUrl = process.env.TELEGRAM_WEBHOOK_URL?.trim() ?? '';

  if (wantStatus) {
    if (!token) {
      console.error('Missing TELEGRAM_BOT_TOKEN in environment.');
      process.exit(1);
    }
    const info = await getWebhookInfo(token);
    console.log(JSON.stringify(info, null, 2));
    return;
  }

  if (!hasMutatingFlag || !confirmed) {
    console.log('=== DRY RUN (no production Telegram API changes made) ===');
    console.log('Pass --confirm-production with --commands, --profile, and/or --webhook after founder approval.\n');
    console.log('Profile Name:', BOT_PROFILE.displayName);
    console.log('Profile Description:', BOT_PROFILE.description);
    console.log('Profile About:', BOT_PROFILE.aboutText);
    console.log('Commands count:', BOT_COMMANDS.length);
    console.log(
      BOT_COMMANDS.map((c) => `${c.command} - ${c.description}`).join('\n')
    );
    console.log('\nWebhook URL (from TELEGRAM_WEBHOOK_URL):', webhookUrl || '(not set)');
    console.log('Webhook secret configured:', Boolean(secret));
    return;
  }

  if (!token) {
    console.error('Missing TELEGRAM_BOT_TOKEN in environment.');
    process.exit(1);
  }

  if (wantCommands) {
    const res = await setMyCommands(token, BOT_COMMANDS);
    console.log('setMyCommands:', res.ok ? 'OK' : res.description);
  }

  if (wantProfile) {
    const nameRes = await setMyName(token, BOT_PROFILE.displayName);
    const descRes = await setMyDescription(token, BOT_PROFILE.description);
    const shortRes = await setMyShortDescription(token, BOT_PROFILE.aboutText);
    console.log('setMyName:', nameRes.ok ? 'OK' : nameRes.description);
    console.log('setMyDescription:', descRes.ok ? 'OK' : descRes.description);
    console.log('setMyShortDescription:', shortRes.ok ? 'OK' : shortRes.description);
  }

  if (wantWebhook) {
    if (!webhookUrl || !webhookUrl.startsWith('https://')) {
      console.error('TELEGRAM_WEBHOOK_URL must be an https:// URL.');
      process.exit(1);
    }
    if (secret.length < 16) {
      console.error('TELEGRAM_WEBHOOK_SECRET must be at least 16 characters.');
      process.exit(1);
    }
    const res = await setWebhook(token, webhookUrl, secret);
    console.log('setWebhook:', res.ok ? 'OK' : res.description);
  }
}

main().catch((err) => {
  console.error('Setup failed:', err instanceof Error ? err.message : 'Unknown error');
  process.exit(1);
});
