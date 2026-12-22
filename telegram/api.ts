import type { InlineKeyboardMarkup } from './types.js';
import type { BotCommandDefinition } from './config.js';
import { cleanEnvValue } from './security.js';

const TELEGRAM_API_BASE = 'https://api.telegram.org';
const REQUEST_TIMEOUT_MS = 8000;

export interface TelegramApiResult<T = unknown> {
  ok: boolean;
  result?: T;
  description?: string;
  error_code?: number;
}

export async function callTelegramApi<T = unknown>(
  botToken: string,
  method: string,
  payload?: Record<string, unknown>
): Promise<TelegramApiResult<T>> {
  const token = cleanEnvValue(botToken);
  if (!token) {
    throw new Error('TELEGRAM_BOT_TOKEN is not configured');
  }

  const endpoint = `${TELEGRAM_API_BASE}/bot${token}/${method}`;
  const response = await fetch(endpoint, {
    method: payload ? 'POST' : 'GET',
    headers: payload ? { 'Content-Type': 'application/json' } : undefined,
    body: payload ? JSON.stringify(payload) : undefined,
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  const rawText = await response.text();
  try {
    return JSON.parse(rawText) as TelegramApiResult<T>;
  } catch {
    return {
      ok: false,
      error_code: response.status,
      description: `Non-JSON response from Telegram API (HTTP ${response.status})`,
    };
  }
}

export async function sendMessage(
  botToken: string,
  chatId: number,
  text: string,
  replyMarkup?: InlineKeyboardMarkup,
  disableWebPagePreview = true
): Promise<TelegramApiResult> {
  return callTelegramApi(botToken, 'sendMessage', {
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: disableWebPagePreview,
    ...(replyMarkup ? { reply_markup: replyMarkup } : {}),
  });
}

export async function editMessageText(
  botToken: string,
  chatId: number,
  messageId: number,
  text: string,
  replyMarkup?: InlineKeyboardMarkup,
  disableWebPagePreview = true
): Promise<TelegramApiResult> {
  return callTelegramApi(botToken, 'editMessageText', {
    chat_id: chatId,
    message_id: messageId,
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: disableWebPagePreview,
    ...(replyMarkup ? { reply_markup: replyMarkup } : {}),
  });
}

export async function answerCallbackQuery(
  botToken: string,
  callbackQueryId: string,
  text?: string
): Promise<TelegramApiResult> {
  return callTelegramApi(botToken, 'answerCallbackQuery', {
    callback_query_id: callbackQueryId,
    ...(text ? { text: text.slice(0, 180) } : {}),
  });
}

export async function setMyCommands(
  botToken: string,
  commands: readonly BotCommandDefinition[]
): Promise<TelegramApiResult> {
  return callTelegramApi(botToken, 'setMyCommands', { commands });
}

export async function setWebhook(
  botToken: string,
  url: string,
  secretToken: string
): Promise<TelegramApiResult> {
  return callTelegramApi(botToken, 'setWebhook', {
    url,
    secret_token: secretToken,
    allowed_updates: ['message', 'callback_query'],
    drop_pending_updates: false,
  });
}

export async function getWebhookInfo(botToken: string): Promise<TelegramApiResult> {
  return callTelegramApi(botToken, 'getWebhookInfo');
}

export async function deleteWebhook(botToken: string): Promise<TelegramApiResult> {
  return callTelegramApi(botToken, 'deleteWebhook');
}

export async function setMyName(botToken: string, name: string): Promise<TelegramApiResult> {
  return callTelegramApi(botToken, 'setMyName', { name });
}

export async function setMyDescription(
  botToken: string,
  description: string
): Promise<TelegramApiResult> {
  return callTelegramApi(botToken, 'setMyDescription', { description });
}

export async function setMyShortDescription(
  botToken: string,
  shortDescription: string
): Promise<TelegramApiResult> {
  return callTelegramApi(botToken, 'setMyShortDescription', {
    short_description: shortDescription,
  });
}
