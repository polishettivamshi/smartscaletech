import { WHATSAPP_CONFIG } from './config.js';
import { cleanEnvValue, isValidWaRecipient } from './security.js';
import type { WhatsAppOutgoingMessage } from './types.js';

export interface SendMessageResult {
  ok: boolean;
  status?: number;
  error?: string;
}

function buildGraphPayload(to: string, message: WhatsAppOutgoingMessage): Record<string, unknown> {
  if (message.type === 'text') {
    return {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to,
      type: 'text',
      text: {
        preview_url: message.previewUrl ?? true,
        body: message.body.slice(0, WHATSAPP_CONFIG.maxTextBodyLength),
      },
    };
  }

  if (message.type === 'buttons') {
    return {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to,
      type: 'interactive',
      interactive: {
        type: 'button',
        ...(message.header
          ? {
              header: {
                type: 'text',
                text: message.header.slice(0, WHATSAPP_CONFIG.maxInteractiveHeaderLength),
              },
            }
          : {}),
        body: {
          text: message.body.slice(0, WHATSAPP_CONFIG.maxInteractiveBodyLength),
        },
        ...(message.footer
          ? {
              footer: {
                text: message.footer.slice(0, WHATSAPP_CONFIG.maxInteractiveFooterLength),
              },
            }
          : {}),
        action: {
          buttons: message.buttons.slice(0, WHATSAPP_CONFIG.maxButtonCount).map((button) => ({
            type: 'reply',
            reply: {
              id: button.id.slice(0, 256),
              title: button.title.slice(0, WHATSAPP_CONFIG.maxButtonTitleLength),
            },
          })),
        },
      },
    };
  }

  return {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to,
    type: 'interactive',
    interactive: {
      type: 'list',
      ...(message.header
        ? {
            header: {
              type: 'text',
              text: message.header.slice(0, WHATSAPP_CONFIG.maxInteractiveHeaderLength),
            },
          }
        : {}),
      body: {
        text: message.body.slice(0, WHATSAPP_CONFIG.maxInteractiveBodyLength),
      },
      ...(message.footer
        ? {
            footer: {
              text: message.footer.slice(0, WHATSAPP_CONFIG.maxInteractiveFooterLength),
            },
          }
        : {}),
      action: {
        button: message.buttonLabel.slice(0, WHATSAPP_CONFIG.maxListButtonLabelLength),
        sections: message.sections,
      },
    },
  };
}

/**
 * Sends ONLY free-tier service replies (text or interactive buttons/list) inside
 * an active user-initiated 24-hour customer service window.
 * Outbound paid templates are intentionally excluded.
 */
export async function sendWhatsAppReply(
  to: string,
  message: WhatsAppOutgoingMessage,
  env: Record<string, string | undefined> = process.env,
  fetchImpl: typeof fetch = fetch
): Promise<SendMessageResult> {
  if (!isValidWaRecipient(to)) {
    return { ok: false, error: 'Invalid recipient format' };
  }

  const accessToken = cleanEnvValue(env.WHATSAPP_ACCESS_TOKEN);
  const phoneNumberId = cleanEnvValue(env.WHATSAPP_PHONE_NUMBER_ID);
  const apiVersion = cleanEnvValue(env.WHATSAPP_API_VERSION) || WHATSAPP_CONFIG.defaultApiVersion;

  if (!accessToken || !phoneNumberId) {
    return { ok: false, error: 'WhatsApp API credentials are not configured' };
  }
  if (!/^\d{5,30}$/.test(phoneNumberId)) {
    return { ok: false, error: 'Invalid WHATSAPP_PHONE_NUMBER_ID format' };
  }
  if (!/^v\d+\.\d+$/.test(apiVersion)) {
    return { ok: false, error: 'Invalid WHATSAPP_API_VERSION format' };
  }

  const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;

  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(buildGraphPayload(to, message)),
    });

    if (!response.ok) {
      let errorCode = '';
      try {
        const errJson = (await response.json()) as {
          error?: { code?: number; type?: string };
        };
        if (errJson?.error?.code !== undefined) {
          errorCode = ` (code ${errJson.error.code})`;
        }
      } catch {
        // Non-JSON error body
      }
      return {
        ok: false,
        status: response.status,
        error: `Meta Graph API returned HTTP ${response.status}${errorCode}`,
      };
    }

    return { ok: true, status: response.status };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message.slice(0, 120) : 'Network failure',
    };
  }
}

export { buildGraphPayload };
