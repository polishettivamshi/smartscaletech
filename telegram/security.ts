export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&#39;';
      default:
        return char;
    }
  });
}

export function isSafeHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function cleanEnvValue(value: string | undefined): string {
  if (!value) return '';
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.length >= 2) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'") && trimmed.length >= 2)
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

export function isBotEnabled(env: Record<string, string | undefined> = process.env): boolean {
  const flag = cleanEnvValue(env.TELEGRAM_BOT_ENABLED).toLowerCase();
  return flag !== 'false' && flag !== '0' && flag !== 'off';
}

const utf8Encoder = new TextEncoder();

function constantTimeEquals(a: string, b: string): boolean {
  const aBytes = utf8Encoder.encode(a);
  const bBytes = utf8Encoder.encode(b);
  const maxLen = Math.max(aBytes.length, bBytes.length);
  let diff = aBytes.length ^ bBytes.length;
  for (let i = 0; i < maxLen; i++) {
    diff |= (aBytes[i] ?? 0) ^ (bBytes[i] ?? 0);
  }
  return diff === 0;
}

export function verifyWebhookSecret(
  headerValue: string | string[] | undefined,
  expectedSecret: string | undefined
): { ok: boolean; reason?: string } {
  const secret = cleanEnvValue(expectedSecret);
  if (!secret) {
    return { ok: false, reason: 'TELEGRAM_WEBHOOK_SECRET is not configured' };
  }
  const provided = Array.isArray(headerValue) ? headerValue[0] : headerValue;
  if (!provided || typeof provided !== 'string') {
    return { ok: false, reason: 'Missing webhook secret header' };
  }

  if (!constantTimeEquals(secret, provided.trim())) {
    return { ok: false, reason: 'Invalid webhook secret' };
  }

  return { ok: true };
}

export function sanitizeIncomingText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\0/g, '').trim().slice(0, maxLength);
}

export function isValidTelegramUpdate(body: unknown): body is Record<string, unknown> & { update_id: number } {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return false;
  const candidate = body as Record<string, unknown>;
  return typeof candidate.update_id === 'number' && Number.isFinite(candidate.update_id);
}

export function truncateTelegramText(text: string, maxLength = 4096): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 30).trimEnd()}\n\n…<i>(View full details online)</i>`;
}
