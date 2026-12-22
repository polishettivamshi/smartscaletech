import type { TelegramUpdate } from './types.js';
import { BOT_CONFIG } from './config.js';
import { answerCallbackQuery, editMessageText, sendMessage } from './api.js';
import { handleIncomingMessage, resolveCallbackQuery } from './router.js';
import {
  cleanEnvValue,
  isBotEnabled,
  isValidTelegramUpdate,
  verifyWebhookSecret,
} from './security.js';

export interface WebhookRequestLike {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

export interface WebhookResponseLike {
  status(code: number): WebhookResponseLike;
  json(payload: Record<string, unknown>): void;
}

function getHeader(
  headers: Record<string, string | string[] | undefined> | undefined,
  name: string
): string | string[] | undefined {
  if (!headers) return undefined;
  const lower = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === lower) return value;
  }
  return undefined;
}

function parseBodyIfNeeded(body: unknown): unknown {
  if (typeof body === 'string') {
    try {
      return JSON.parse(body);
    } catch {
      return null;
    }
  }
  if (body instanceof Uint8Array) {
    try {
      return JSON.parse(new TextDecoder().decode(body));
    } catch {
      return null;
    }
  }
  return body;
}

export async function handleTelegramWebhook(
  req: WebhookRequestLike,
  res: WebhookResponseLike,
  env: Record<string, string | undefined> = process.env
): Promise<void> {
  const method = (req.method ?? 'GET').toUpperCase();
  const enabled = isBotEnabled(env);
  const botToken = cleanEnvValue(env.TELEGRAM_BOT_TOKEN);
  const webhookSecret = cleanEnvValue(env.TELEGRAM_WEBHOOK_SECRET);

  if (method === 'GET') {
    res.status(200).json({
      status: 'ok',
      bot: BOT_CONFIG.botUsername,
      mode: 'webhook',
      enabled,
      configured: Boolean(botToken && webhookSecret),
    });
    return;
  }

  if (method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  if (!enabled) {
    res.status(200).json({ ok: true, disabled: true });
    return;
  }

  const secretCheck = verifyWebhookSecret(
    getHeader(req.headers, 'x-telegram-bot-api-secret-token'),
    webhookSecret
  );
  if (!secretCheck.ok) {
    console.warn('[Telegram Webhook Auth Rejected]', secretCheck.reason);
    res.status(401).json({ error: 'Unauthorized webhook request' });
    return;
  }

  if (!botToken) {
    console.error('[Telegram Webhook Config Error] TELEGRAM_BOT_TOKEN is missing');
    res.status(503).json({ error: 'Telegram bot token is not configured' });
    return;
  }

  const parsedBody = parseBodyIfNeeded(req.body);
  if (!isValidTelegramUpdate(parsedBody)) {
    console.warn('[Telegram Webhook Invalid Payload]', typeof req.body);
    res.status(400).json({ error: 'Invalid Telegram update payload' });
    return;
  }

  const update = parsedBody as unknown as TelegramUpdate;

  try {
    if (update.callback_query) {
      const cq = update.callback_query;
      const { view, answerText } = resolveCallbackQuery(cq);

      const cbAck = await answerCallbackQuery(botToken, cq.id, answerText).catch(() => null);
      if (cbAck && !cbAck.ok) {
        console.warn('[Telegram answerCallbackQuery Failed]', cbAck.error_code, cbAck.description);
      }

      const chatId = cq.message?.chat?.id;
      const messageId = cq.message?.message_id;
      if (typeof chatId === 'number' && typeof messageId === 'number') {
        const editRes = await editMessageText(
          botToken,
          chatId,
          messageId,
          view.text,
          view.replyMarkup,
          view.disableWebPagePreview ?? true
        );
        if (!editRes.ok) {
          const desc = (editRes.description ?? '').toLowerCase();
          if (!desc.includes('message is not modified')) {
            console.warn('[Telegram editMessageText Failed]', editRes.error_code, editRes.description);
            const fallbackRes = await sendMessage(
              botToken,
              chatId,
              view.text,
              view.replyMarkup,
              view.disableWebPagePreview ?? true
            );
            if (!fallbackRes.ok) {
              console.error('[Telegram sendMessage Fallback Failed]', fallbackRes.error_code, fallbackRes.description);
            }
          }
        }
      }
    } else {
      const msg = update.message;
      if (msg?.chat?.id && typeof msg.chat.id === 'number') {
        const view = handleIncomingMessage(msg);
        const sendRes = await sendMessage(
          botToken,
          msg.chat.id,
          view.text,
          view.replyMarkup,
          view.disableWebPagePreview ?? true
        );
        if (!sendRes.ok) {
          console.error('[Telegram sendMessage Failed]', sendRes.error_code, sendRes.description);
        }
      } else {
        console.warn('[Telegram Webhook Ignored Update] No message.chat.id or callback_query');
      }
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    // Log minimal non-sensitive error info; return 200 to avoid Telegram retry storms on malformed updates
    console.error('[Telegram Webhook Error]', err instanceof Error ? err.message : 'Unknown error');
    res.status(200).json({ ok: false });
  }
}
