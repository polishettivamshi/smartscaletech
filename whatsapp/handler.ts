import { sendWhatsAppReply } from './api.js';
import { routeWhatsAppMessage } from './router.js';
import {
  cleanEnvValue,
  isValidWaRecipient,
  isValidWhatsAppWebhookPayload,
  isWhatsAppBotEnabled,
  verifyHubChallenge,
  verifyWhatsAppSignature,
} from './security.js';
import type { WhatsAppIncomingMessage } from './types.js';

export interface WebhookRequest {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
  rawBody?: Buffer | Uint8Array | string;
}

export interface WebhookResponse {
  status(code: number): WebhookResponse;
  json(payload: Record<string, unknown>): void;
  send?(body: string): void;
  setHeader?(name: string, value: string): void;
}

function parseRawJson(raw: Buffer | Uint8Array | string | undefined, fallbackBody: unknown): unknown {
  if (raw !== undefined) {
    const text =
      typeof raw === 'string'
        ? raw
        : new TextDecoder().decode(raw);
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  }
  if (typeof fallbackBody === 'string') {
    try {
      return JSON.parse(fallbackBody);
    } catch {
      return null;
    }
  }
  if (fallbackBody instanceof Uint8Array) {
    try {
      return JSON.parse(new TextDecoder().decode(fallbackBody));
    } catch {
      return null;
    }
  }
  return fallbackBody;
}

function getHeader(
  headers: Record<string, string | string[] | undefined> | undefined,
  name: string
): string | string[] | undefined {
  if (!headers) return undefined;
  const target = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === target) {
      return value;
    }
  }
  return undefined;
}

function extractIncomingMessages(payload: {
  entry?: Array<{
    changes?: Array<{
      field?: string;
      value?: { messages?: WhatsAppIncomingMessage[] };
    }>;
  }>;
}): WhatsAppIncomingMessage[] {
  const messages: WhatsAppIncomingMessage[] = [];
  for (const entry of payload.entry ?? []) {
    for (const change of entry.changes ?? []) {
      if (change.field && change.field !== 'messages') continue;
      for (const msg of change.value?.messages ?? []) {
        if (msg && typeof msg === 'object' && isValidWaRecipient(msg.from)) {
          messages.push(msg);
        }
      }
    }
  }
  return messages;
}

export async function handleWhatsAppWebhook(
  req: WebhookRequest,
  res: WebhookResponse,
  env: Record<string, string | undefined> = process.env,
  fetchImpl: typeof fetch = fetch
): Promise<void> {
  const method = (req.method ?? '').toUpperCase();
  const enabled = isWhatsAppBotEnabled(env);

  if (method === 'GET') {
    // Meta webhook verification handshake
    if (req.query && req.query['hub.mode'] !== undefined) {
      if (!enabled) {
        res.status(503).json({ ok: false, error: 'WhatsApp bot is disabled' });
        return;
      }
      const verification = verifyHubChallenge(req.query, env.WHATSAPP_VERIFY_TOKEN);
      if (!verification.ok || verification.challenge === undefined) {
        console.warn('[WhatsApp Webhook Verify Rejected]', verification.reason);
        res.status(verification.status).json({ ok: false, error: 'Webhook verification failed' });
        return;
      }
      res.setHeader?.('Content-Type', 'text/plain; charset=utf-8');
      if (typeof res.send === 'function') {
        res.status(200).send(verification.challenge);
      } else {
        res.status(200).json({ challenge: verification.challenge });
      }
      return;
    }

    // Safe health status check (exposes no secrets)
    const configured = Boolean(
      cleanEnvValue(env.WHATSAPP_ACCESS_TOKEN) &&
        cleanEnvValue(env.WHATSAPP_PHONE_NUMBER_ID) &&
        cleanEnvValue(env.WHATSAPP_VERIFY_TOKEN) &&
        cleanEnvValue(env.WHATSAPP_APP_SECRET)
    );
    res.status(200).json({
      ok: true,
      service: 'SmartScaleTech WhatsApp Bot',
      enabled,
      configured,
      mode: 'free-tier-service-replies-only',
    });
    return;
  }

  if (method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  if (!enabled) {
    res.status(200).json({ ok: true, disabled: true });
    return;
  }

  const rawForSig =
    req.rawBody !== undefined
      ? req.rawBody
      : typeof req.body === 'string' || req.body instanceof Uint8Array
        ? req.body
        : undefined;

  const signature = getHeader(req.headers, 'x-hub-signature-256');
  const sigCheck = verifyWhatsAppSignature(rawForSig, signature, env.WHATSAPP_APP_SECRET);
  if (!sigCheck.ok) {
    console.warn('[WhatsApp Webhook Auth Rejected]', sigCheck.reason);
    res.status(401).json({ ok: false, error: 'Unauthorized' });
    return;
  }

  const body = parseRawJson(req.rawBody, req.body);
  if (!isValidWhatsAppWebhookPayload(body)) {
    res.status(400).json({ ok: false, error: 'Invalid WhatsApp webhook payload' });
    return;
  }

  const messages = extractIncomingMessages(body);
  if (messages.length === 0) {
    // Delivery/read status callbacks — acknowledge cleanly with zero outbound messages
    res.status(200).json({ ok: true, processed: 0 });
    return;
  }

  let processed = 0;
  for (const msg of messages) {
    const outgoing = routeWhatsAppMessage(msg);
    const result = await sendWhatsAppReply(msg.from, outgoing, env, fetchImpl);
    if (!result.ok) {
      console.error('[WhatsApp Reply Error]', result.error ?? 'Unknown error');
    } else {
      processed += 1;
    }
  }

  // Always return 200 to prevent Meta from retrying valid signed webhooks excessively
  res.status(200).json({ ok: true, processed });
}
