import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { describe, it } from 'node:test';
import { buildGraphPayload } from '../api.js';
import { handleWhatsAppWebhook } from '../handler.js';
import {
  handleWhatsAppAction,
  handleWhatsAppText,
  renderBusinessMenu,
  renderCareerMenu,
  renderConsultationMenu,
  renderFaqMenu,
  renderMainMenu,
  renderToolsMenu,
  routeWhatsAppMessage,
} from '../router.js';
import { verifyHubChallenge, verifyWhatsAppSignature } from '../security.js';
import type { WhatsAppOutgoingMessage } from '../types.js';

function assertInteractiveLimits(msg: WhatsAppOutgoingMessage, label: string): void {
  if (msg.type === 'text') {
    assert.ok(msg.body.length <= 4096, `${label}: text body exceeds 4096 chars`);
    return;
  }
  assert.ok(msg.body.length <= 1024, `${label}: interactive body exceeds 1024 chars`);
  if (msg.header) assert.ok(msg.header.length <= 60, `${label}: header exceeds 60 chars`);
  if (msg.footer) assert.ok(msg.footer.length <= 60, `${label}: footer exceeds 60 chars`);

  if (msg.type === 'buttons') {
    assert.ok(msg.buttons.length >= 1 && msg.buttons.length <= 3, `${label}: invalid button count`);
    for (const btn of msg.buttons) {
      assert.ok(Array.from(btn.title).length <= 20, `${label}: button "${btn.title}" exceeds 20 chars`);
    }
  } else {
    assert.ok(Array.from(msg.buttonLabel).length <= 20, `${label}: list button exceeds 20 chars`);
    let totalRows = 0;
    for (const section of msg.sections) {
      assert.ok(Array.from(section.title).length <= 24, `${label}: section title exceeds 24 chars`);
      for (const row of section.rows) {
        totalRows += 1;
        assert.ok(Array.from(row.title).length <= 24, `${label}: row title "${row.title}" exceeds 24 chars`);
        if (row.description) {
          assert.ok(
            Array.from(row.description).length <= 72,
            `${label}: row description exceeds 72 chars`
          );
        }
      }
    }
    assert.ok(totalRows >= 1 && totalRows <= 10, `${label}: total rows ${totalRows} exceeds 10`);
  }
}

function makeMockRes() {
  const out: { status: number; jsonBody?: Record<string, unknown>; textBody?: string } = {
    status: 0,
  };
  return {
    out,
    res: {
      status(code: number) {
        out.status = code;
        return this;
      },
      json(payload: Record<string, unknown>) {
        out.jsonBody = payload;
      },
      send(body: string) {
        out.textBody = body;
      },
      setHeader() {},
    },
  };
}

function signBody(body: string, secret: string): string {
  return `sha256=${createHmac('sha256', secret).update(body, 'utf8').digest('hex')}`;
}

describe('SmartScaleTech WhatsApp Bot menus & limits', () => {
  it('enforces Meta Cloud API interactive limits across all core menus', () => {
    const views: Array<[string, WhatsAppOutgoingMessage]> = [
      ['main-en', renderMainMenu('en')],
      ['main-te', renderMainMenu('te')],
      ['main-hi', renderMainMenu('hi')],
      ['career', renderCareerMenu('en')],
      ['business', renderBusinessMenu('en')],
      ['tools', renderToolsMenu('en')],
      ['consultations', renderConsultationMenu('en')],
      ['faq', renderFaqMenu('en')],
      ['pricing', handleWhatsAppAction('l:en:pricing')],
      ['offers', handleWhatsAppAction('l:en:offers')],
      ['course', handleWhatsAppAction('l:en:course:python-development')],
      ['syllabus', handleWhatsAppAction('l:en:csyl:python-development')],
      ['course-fee', handleWhatsAppAction('l:en:cfee:python-development')],
      ['language', handleWhatsAppAction('l:en:lang')],
      ['contact', handleWhatsAppAction('l:en:contact')],
    ];

    for (const [label, msg] of views) {
      assertInteractiveLimits(msg, label);
    }
  });

  it('adapts channel references and UTM tags from shared Telegram catalog/i18n', () => {
    const atsTool = handleWhatsAppText('ats checker');
    assert.ok(atsTool.body.includes('utm_source=whatsapp'));
    assert.ok(!atsTool.body.includes('utm_source=telegram'));
    assert.ok(!/\bTelegram\b/.test(atsTool.body));

    const privacy = routeWhatsAppMessage({
      from: '919000859695',
      id: 'wamid.doc',
      type: 'document',
    });
    assert.ok(privacy.body.includes('WhatsApp'));
    assert.ok(!/\bTelegram\b/.test(privacy.body));
  });

  it('routes keyword messages and interactive replies statelessly across en/te/hi', () => {
    const telugu = handleWhatsAppText('telugu');
    assert.ok(telugu.body.includes('తెలుగు'));

    const hindi = handleWhatsAppAction('l:hi:setlang');
    assert.ok(hindi.body.includes('हिन्दी'));

    const resume = routeWhatsAppMessage({
      from: '919000859695',
      id: 'wamid.1',
      type: 'interactive',
      interactive: { type: 'list_reply', list_reply: { id: 'l:en:svc:resume-writing', title: 'ATS Resume' } },
    });
    assert.ok(resume.body.includes('₹239'));
    assert.ok(resume.body.includes('utm_source=whatsapp'));
  });

  it('never builds paid template message payloads', () => {
    const textPayload = buildGraphPayload('919000859695', { type: 'text', body: 'Hello' });
    assert.equal(textPayload.type, 'text');
    assert.notEqual(textPayload.type, 'template');

    const menuPayload = buildGraphPayload('919000859695', renderMainMenu('en'));
    assert.equal(menuPayload.type, 'interactive');
    assert.notEqual(menuPayload.type, 'template');
  });
});

describe('SmartScaleTech WhatsApp Bot security & webhook handler', () => {
  const env = {
    WHATSAPP_BOT_ENABLED: 'true',
    WHATSAPP_ACCESS_TOKEN: 'test-token',
    WHATSAPP_PHONE_NUMBER_ID: '123456789012345',
    WHATSAPP_VERIFY_TOKEN: 'my-verify-token-123',
    WHATSAPP_APP_SECRET: 'my-app-secret-456',
  };

  it('verifies GET hub.challenge strictly and serves safe health check', async () => {
    const okChallenge = verifyHubChallenge(
      {
        'hub.mode': 'subscribe',
        'hub.verify_token': 'my-verify-token-123',
        'hub.challenge': '987654321',
      },
      env.WHATSAPP_VERIFY_TOKEN
    );
    assert.equal(okChallenge.ok, true);
    assert.equal(okChallenge.challenge, '987654321');

    const badChallenge = verifyHubChallenge(
      {
        'hub.mode': 'subscribe',
        'hub.verify_token': 'wrong-token',
        'hub.challenge': '987654321',
      },
      env.WHATSAPP_VERIFY_TOKEN
    );
    assert.equal(badChallenge.ok, false);
    assert.equal(badChallenge.status, 403);

    const health = makeMockRes();
    await handleWhatsAppWebhook({ method: 'GET', query: {} }, health.res, env);
    assert.equal(health.out.status, 200);
    assert.equal(health.out.jsonBody?.configured, true);
    assert.equal(health.out.jsonBody?.mode, 'free-tier-service-replies-only');
  });

  it('rejects unsigned or tampered POST payloads with 401', async () => {
    const raw = JSON.stringify({
      object: 'whatsapp_business_account',
      entry: [],
    });

    const missing = makeMockRes();
    await handleWhatsAppWebhook({ method: 'POST', rawBody: raw, headers: {} }, missing.res, env);
    assert.equal(missing.out.status, 401);

    const tampered = verifyWhatsAppSignature(raw, signBody(`${raw} `, env.WHATSAPP_APP_SECRET), env.WHATSAPP_APP_SECRET);
    assert.equal(tampered.ok, false);
  });

  it('ignores delivery status receipts with zero outbound calls', async () => {
    const raw = JSON.stringify({
      object: 'whatsapp_business_account',
      entry: [
        {
          changes: [
            {
              field: 'messages',
              value: { statuses: [{ id: 'wamid.x', status: 'read' }] },
            },
          ],
        },
      ],
    });
    let called = false;
    const mockFetch: typeof fetch = async () => {
      called = true;
      return new Response('{}', { status: 200 });
    };
    const mock = makeMockRes();
    await handleWhatsAppWebhook(
      { method: 'POST', rawBody: raw, headers: { 'x-hub-signature-256': signBody(raw, env.WHATSAPP_APP_SECRET) } },
      mock.res,
      env,
      mockFetch
    );
    assert.equal(mock.out.status, 200);
    assert.equal(mock.out.jsonBody?.processed, 0);
    assert.equal(called, false);
  });

  it('dispatches exactly one free-tier reply for a valid signed incoming message', async () => {
    const raw = JSON.stringify({
      object: 'whatsapp_business_account',
      entry: [
        {
          changes: [
            {
              field: 'messages',
              value: {
                messages: [
                  {
                    from: '919000859695',
                    id: 'wamid.123',
                    type: 'text',
                    text: { body: 'hi' },
                  },
                ],
              },
            },
          ],
        },
      ],
    });

    const sent: Array<{ url: string; body: Record<string, unknown> }> = [];
    const mockFetch: typeof fetch = async (input, init) => {
      sent.push({
        url: String(input),
        body: JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>,
      });
      return new Response(JSON.stringify({ messages: [{ id: 'wamid.reply' }] }), { status: 200 });
    };

    const mock = makeMockRes();
    await handleWhatsAppWebhook(
      {
        method: 'POST',
        rawBody: raw,
        headers: { 'x-hub-signature-256': signBody(raw, env.WHATSAPP_APP_SECRET) },
      },
      mock.res,
      env,
      mockFetch
    );
    assert.equal(mock.out.status, 200);
    assert.equal(mock.out.jsonBody?.processed, 1);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].body.type, 'interactive');
    assert.equal(sent[0].body.to, '919000859695');
  });
});
