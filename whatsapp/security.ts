import { createHmac, timingSafeEqual } from 'node:crypto';
import { cleanEnvValue } from '../telegram/security.js';
import type { WhatsAppWebhookPayload } from './types.js';

export { cleanEnvValue };

export function isWhatsAppBotEnabled(env: Record<string, string | undefined> = process.env): boolean {
  const flag = cleanEnvValue(env.WHATSAPP_BOT_ENABLED).toLowerCase();
  return flag !== 'false' && flag !== '0' && flag !== 'off';
}

function constantTimeStringEquals(a: string, b: string): boolean {
  const aBuf = Buffer.from(a, 'utf8');
  const bBuf = Buffer.from(b, 'utf8');
  if (aBuf.length !== bBuf.length) {
    return false;
  }
  return timingSafeEqual(aBuf, bBuf);
}

export function verifyHubChallenge(
  query: Record<string, string | string[] | undefined> | undefined,
  expectedVerifyToken: string | undefined
): { ok: boolean; status: number; challenge?: string; reason?: string } {
  const modeRaw = query?.['hub.mode'];
  const tokenRaw = query?.['hub.verify_token'];
  const challengeRaw = query?.['hub.challenge'];

  const mode = Array.isArray(modeRaw) ? modeRaw[0] : modeRaw;
  const token = Array.isArray(tokenRaw) ? tokenRaw[0] : tokenRaw;
  const challenge = Array.isArray(challengeRaw) ? challengeRaw[0] : challengeRaw;

  const expected = cleanEnvValue(expectedVerifyToken);
  if (!expected) {
    return { ok: false, status: 503, reason: 'WHATSAPP_VERIFY_TOKEN is not configured' };
  }
  if (mode !== 'subscribe' || typeof token !== 'string' || typeof challenge !== 'string') {
    return { ok: false, status: 400, reason: 'Invalid verification query parameters' };
  }
  if (!constantTimeStringEquals(expected, token.trim())) {
    return { ok: false, status: 403, reason: 'Invalid verify token' };
  }

  return { ok: true, status: 200, challenge };
}

export function verifyWhatsAppSignature(
  rawBody: Buffer | Uint8Array | string | null | undefined,
  signatureHeader: string | string[] | undefined,
  appSecret: string | undefined
): { ok: boolean; reason?: string } {
  const secret = cleanEnvValue(appSecret);
  if (!secret) {
    return { ok: false, reason: 'WHATSAPP_APP_SECRET is not configured' };
  }
  const header = Array.isArray(signatureHeader) ? signatureHeader[0] : signatureHeader;
  if (!header || typeof header !== 'string' || !header.startsWith('sha256=')) {
    return { ok: false, reason: 'Missing or invalid X-Hub-Signature-256 header' };
  }
  if (!rawBody) {
    return { ok: false, reason: 'Missing raw request body for signature verification' };
  }

  const providedHex = header.slice('sha256='.length).trim().toLowerCase();
  if (!/^[a-f0-9]{64}$/.test(providedHex)) {
    return { ok: false, reason: 'Malformed signature digest' };
  }

  const payloadBuf =
    typeof rawBody === 'string'
      ? Buffer.from(rawBody, 'utf8')
      : Buffer.from(rawBody.buffer, rawBody.byteOffset, rawBody.byteLength);

  const expectedHex = createHmac('sha256', secret).update(payloadBuf).digest('hex');
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  const providedBuf = Buffer.from(providedHex, 'hex');

  if (expectedBuf.length !== providedBuf.length || !timingSafeEqual(expectedBuf, providedBuf)) {
    return { ok: false, reason: 'Signature mismatch' };
  }

  return { ok: true };
}

export function sanitizeIncomingText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\0/g, '').trim().slice(0, maxLength);
}

export function isValidWaRecipient(value: unknown): value is string {
  return typeof value === 'string' && /^[1-9]\d{6,15}$/.test(value);
}

export function isValidWhatsAppWebhookPayload(body: unknown): body is WhatsAppWebhookPayload {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return false;
  const candidate = body as Record<string, unknown>;
  return candidate.object === 'whatsapp_business_account' && Array.isArray(candidate.entry);
}
