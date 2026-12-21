import { handleTelegramWebhook } from './handler.js';

export interface CloudflareEnv {
  TELEGRAM_BOT_ENABLED?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_WEBHOOK_SECRET?: string;
  TELEGRAM_WEBHOOK_URL?: string;
}

/**
 * Deployment Option B: Standalone Cloudflare Worker (Free Tier).
 * Do NOT deploy this simultaneously with the Vercel webhook (/api/telegram/webhook).
 */
export default {
  async fetch(request: Request, env: CloudflareEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== '/' && url.pathname !== '/api/telegram/webhook' && url.pathname !== '/webhook') {
      return new Response(JSON.stringify({ error: 'Not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    let body: unknown = undefined;
    if (request.method === 'POST') {
      const contentType = request.headers.get('content-type') ?? '';
      if (!contentType.includes('application/json')) {
        return new Response(JSON.stringify({ error: 'Expected application/json' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
        });
      }
      try {
        body = await request.json();
      } catch {
        return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
        });
      }
    }

    const headers: Record<string, string> = {};
    const secretHeader = request.headers.get('x-telegram-bot-api-secret-token');
    if (secretHeader) headers['x-telegram-bot-api-secret-token'] = secretHeader;

    let statusCode = 200;
    let payload: Record<string, unknown> = { ok: true };

    const res = {
      status(code: number) {
        statusCode = code;
        return res;
      },
      json(data: Record<string, unknown>) {
        payload = data;
      },
    };

    await handleTelegramWebhook(
      { method: request.method, headers, body },
      res,
      {
        TELEGRAM_BOT_ENABLED: env.TELEGRAM_BOT_ENABLED,
        TELEGRAM_BOT_TOKEN: env.TELEGRAM_BOT_TOKEN,
        TELEGRAM_WEBHOOK_SECRET: env.TELEGRAM_WEBHOOK_SECRET,
        TELEGRAM_WEBHOOK_URL: env.TELEGRAM_WEBHOOK_URL,
      }
    );

    return new Response(JSON.stringify(payload), {
      status: statusCode,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  },
};
