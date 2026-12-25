import { WHATSAPP_CONFIG } from './config.js';
import type { WhatsAppListSection, WhatsAppReplyButton } from './types.js';

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

/**
 * Converts Telegram-style HTML snippets from shared i18n strings into
 * WhatsApp-safe formatting (*bold*, _italic_) and adapts channel references.
 */
export function htmlToWhatsApp(input: string): string {
  const formatted = input
    .replace(/<b>([\s\S]*?)<\/b>/gi, '*$1*')
    .replace(/<i>([\s\S]*?)<\/i>/gi, '_$1_')
    .replace(/<\/?[^>]+>/g, '');

  return decodeHtmlEntities(formatted)
    .replace(/\bTelegram\b/g, 'WhatsApp')
    .replace(/utm_source=telegram\b/g, 'utm_source=whatsapp')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function stripFormatting(input: string): string {
  return htmlToWhatsApp(input)
    .replace(/[*_~`]/g, '')
    .replace(/^[^\p{L}\p{N}]+/u, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function truncateChars(value: string, maxLength: number): string {
  const chars = Array.from(value.trim());
  if (chars.length <= maxLength) return chars.join('');
  if (maxLength <= 1) return chars.slice(0, maxLength).join('');
  return `${chars.slice(0, maxLength - 1).join('').trimEnd()}…`;
}

export function clampBody(value: string, maxLength: number): string {
  const trimmed = value.trim();
  if (trimmed.length <= maxLength) return trimmed;
  return `${trimmed.slice(0, Math.max(0, maxLength - 26)).trimEnd()}\n\n…(More on website)`;
}

export function normalizeButtons(buttons: WhatsAppReplyButton[]): WhatsAppReplyButton[] {
  return buttons.slice(0, WHATSAPP_CONFIG.maxButtonCount).map((btn) => ({
    id: btn.id.slice(0, 256),
    title: truncateChars(btn.title, WHATSAPP_CONFIG.maxButtonTitleLength),
  }));
}

export function normalizeSections(sections: WhatsAppListSection[]): WhatsAppListSection[] {
  const result: WhatsAppListSection[] = [];
  let remainingRows = WHATSAPP_CONFIG.maxListTotalRows;

  for (const section of sections) {
    if (remainingRows <= 0) break;
    const rows = section.rows.slice(0, remainingRows).map((row) => ({
      id: row.id.slice(0, 200),
      title: truncateChars(row.title, WHATSAPP_CONFIG.maxListRowTitleLength),
      ...(row.description
        ? {
            description: truncateChars(
              row.description,
              WHATSAPP_CONFIG.maxListRowDescriptionLength
            ),
          }
        : {}),
    }));
    if (rows.length > 0) {
      result.push({
        title: truncateChars(section.title, WHATSAPP_CONFIG.maxListSectionTitleLength),
        rows,
      });
      remainingRows -= rows.length;
    }
  }

  return result;
}
