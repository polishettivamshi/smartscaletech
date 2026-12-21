import type { TelegramUpdate } from './types.js';
import { BOT_CONFIG } from './config.js';
import { answerCallbackQuery, editMessageText, sendMessage } from './api.js';
import { handleIncomingMessage, resolveCallbackQuery } from './router.js';
import { isBotEnabled, isValidTelegramUpdate, verifyWebhookSecret } from './security.js';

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

export async function handleTelegramWebhook(
  req: WebhookRequestLike,
  res: WebhookResponseLike,
  env: Record<string, string | undefined> = process.env
): Promise<void> {
  const method = (req.method ?? 'GET').toUpperCase();
  const enabled = isBotEnabled(env);

  if (method === 'GET') {
    res.status(200).json({
      status: 'ok',
      bot: BOT_CONFIG.botUsername,
      mode: 'webhook',
      enabled,
      configured: Boolean(env.TELEGRAM_BOT_TOKEN?.trim() && env.TELEGRAM_WEBHOOK_SECRET?.trim()),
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
    env.TELEGRAM_WEBHOOK_SECRET
  );
  if (!secretCheck.ok) {
    res.status(401).json({ error: 'Unauthorized webhook request' });
    return;
  }

  const botToken = env.TELEGRAM_BOT_TOKEN?.trim() ?? '';
  if (!botToken) {
    res.status(503).json({ error: 'Telegram bot token is not configured' });
    return;
  }

  if (!isValidTelegramUpdate(req.body)) {
    res.status(400).json({ error: 'Invalid Telegram update payload' });
    return;
  }

  const update = req.body as unknown as TelegramUpdate;

  try {
    if (update.callback_query) {
      const cq = update.callback_query;
      const { view, answerText } = resolveCallbackQuery(cq);

      await answerCallbackQuery(botToken, cq.id, answerText).catch(() => null);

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
            await sendMessage(
              botToken,
              chatId,
              view.text,
              view.replyMarkup,
              view.disableWebPagePreview ?? true
            );
          }
        }
      }
    } else {
      const msg = update.message;
      if (msg?.chat?.id && typeof msg.chat.id === 'number') {
        const view = handleIncomingMessage(msg);
        await sendMessage(
          botToken,
          msg.chat.id,
          view.text,
          view.replyMarkup,
          view.disableWebPagePreview ?? true
        );
      }
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    // Log minimal non-sensitive error info; return 200 to avoid Telegram retry storms on malformed updates
    console.error('[Telegram Webhook Error]', err instanceof Error ? err.message : 'Unknown error');
    res.status(200).json({ ok: false });
  }
}
