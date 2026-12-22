import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_TELEGRAM_SERVICES,
  FREE_CONSULTATIONS,
  FREE_TOOLS,
  TELEGRAM_COURSES,
  TELEGRAM_ESTIMATOR_ITEMS,
  TOTAL_STRUCTURED_SERVICE_COUNT,
  getServiceCoverageReport,
} from '../catalog.js';
import { BOT_COMMANDS, BOT_CONFIG, buildWebsiteUrl } from '../config.js';
import {
  handleCallbackData,
  handleCommand,
  handleIncomingMessage,
  handleTextMessage,
  renderMainMenu,
} from '../router.js';
import { handleTelegramWebhook } from '../handler.js';
import {
  escapeHtml,
  isBotEnabled,
  isSafeHttpUrl,
  verifyWebhookSecret,
} from '../security.js';
import type { InlineKeyboardMarkup, SupportedLanguage } from '../types.js';

function collectButtons(markup: InlineKeyboardMarkup) {
  return markup.inline_keyboard.flat();
}

function assertValidMarkup(markup: InlineKeyboardMarkup, context: string) {
  const buttons = collectButtons(markup);
  assert.ok(buttons.length > 0, `${context}: keyboard must have buttons`);
  for (const btn of buttons) {
    if (btn.callback_data) {
      const byteLength = new TextEncoder().encode(btn.callback_data).byteLength;
      assert.ok(
        byteLength <= 64,
        `${context}: callback_data "${btn.callback_data}" exceeds 64 bytes (${byteLength})`
      );
    }
    if (btn.url) {
      assert.ok(
        isSafeHttpUrl(btn.url),
        `${context}: invalid or unsafe button URL "${btn.url}"`
      );
      assert.ok(
        !btn.url.startsWith('mailto:'),
        `${context}: Telegram inline keyboard URL buttons must not use mailto:`
      );
    }
  }
}

describe('SmartScaleTech Telegram Bot catalog coverage', () => {
  it('exposes all 19 studio services without duplication and covers all 18 estimator items', () => {
    assert.equal(TOTAL_STRUCTURED_SERVICE_COUNT, 19);
    assert.equal(ALL_TELEGRAM_SERVICES.length, 19);
    assert.equal(TELEGRAM_ESTIMATOR_ITEMS.length, 18);

    const uniqueSlugs = new Set(ALL_TELEGRAM_SERVICES.map((s) => s.slug));
    assert.equal(uniqueSlugs.size, 19);

    const coveredOfferIds = new Set(
      ALL_TELEGRAM_SERVICES.map((s) => s.offerServiceId).filter(Boolean)
    );
    for (const item of TELEGRAM_ESTIMATOR_ITEMS) {
      assert.ok(
        coveredOfferIds.has(item.id),
        `Estimator item "${item.id}" must be represented by at least one Telegram service`
      );
    }

    const report = getServiceCoverageReport();
    assert.equal(report.length, 19);
    assert.ok(report.every((row) => row.availableInTelegram));
  });

  it('preserves authoritative web development timeline and interview coaching configuration', () => {
    const webDev = handleCallbackData('l:en:svc:web-development').view;
    assert.match(webDev.text, /3–5 working days for standard five-page websites/);
    assert.match(webDev.text, /scope and complexity/);

    const coaching = handleCallbackData('l:en:svc:interview-coaching').view;
    assert.match(coaching.text, /2 scheduled sessions/);
    assert.match(coaching.text, /90 minutes total/);
    assert.match(coaching.text, /45 minutes per session/);
    assert.match(coaching.text, /₹479/);
  });

  it('includes all 5 free tools and 4 consultation options with UTM tracking', () => {
    assert.equal(FREE_TOOLS.length, 5);
    for (const tool of FREE_TOOLS) {
      const view = handleCallbackData(`l:en:tool:${tool.id}`).view;
      assertValidMarkup(view.replyMarkup, `tool:${tool.id}`);
      const urlBtn = collectButtons(view.replyMarkup).find((b) => b.url);
      assert.ok(urlBtn?.url, `tool:${tool.id} should include a launch URL button`);
      assert.match(urlBtn.url, /utm_source=telegram/);
      assert.match(urlBtn.url, /utm_medium=bot/);
      assert.match(urlBtn.url, /utm_campaign=organic_leads/);
    }

    assert.equal(FREE_CONSULTATIONS.length, 4);
    for (const con of FREE_CONSULTATIONS) {
      const view = handleCallbackData(`l:en:con:${con.id}`).view;
      assertValidMarkup(view.replyMarkup, `con:${con.id}`);
      assert.match(view.text, /Included for free/);
      assert.match(view.text, /Outside free scope/);
    }
  });

  it('exposes Python Backend Development course details, syllabus, and fee without placement guarantees', () => {
    assert.ok(TELEGRAM_COURSES.some((c) => c.slug === 'python-development'));
    const overview = handleCallbackData('l:en:course:python-development').view;
    assertValidMarkup(overview.replyMarkup, 'course overview');
    assert.match(overview.text, /INR 30,000/);
    assert.match(overview.text, /not guaranteed/i);

    const syllabus = handleCallbackData('l:en:csyl:python-development').view;
    assert.match(syllabus.text, /Month 1/);
    assert.match(syllabus.text, /Month 3/);

    const fee = handleCallbackData('l:en:cfee:python-development').view;
    assert.match(fee.text, /INR 40,000/);
    assert.match(fee.text, /25% off/i);
  });
});

describe('SmartScaleTech Telegram Bot commands, keyboards & multilingual routing', () => {
  it('supports all 15 commands including @SmartScaleTechBot suffix', () => {
    assert.equal(BOT_COMMANDS.length, 15);
    for (const cmd of BOT_COMMANDS) {
      const view = handleCommand(`/${cmd.command}`, 'en');
      assertValidMarkup(view.replyMarkup, `cmd:${cmd.command}`);
      assert.ok(view.text.length > 20, `cmd:${cmd.command} returned empty text`);

      const withMention = handleCommand(`/${cmd.command}${BOT_CONFIG.botUsername}`, 'en');
      assert.equal(withMention.text, view.text);
    }
  });

  it('supports English, Telugu, and Hindi statelessly with all 11 main menu buttons', () => {
    const langs: SupportedLanguage[] = ['en', 'te', 'hi'];
    for (const lang of langs) {
      const main = renderMainMenu(lang);
      const buttons = collectButtons(main.replyMarkup);
      assert.equal(buttons.length, 11, `${lang} main menu should have 11 buttons`);
      assertValidMarkup(main.replyMarkup, `main:${lang}`);

      // Verify callback_data preserves language prefix
      for (const btn of buttons) {
        if (btn.callback_data) {
          assert.ok(
            btn.callback_data.startsWith(`l:${lang}:`),
            `Expected language prefix l:${lang}: on "${btn.callback_data}"`
          );
          const next = handleCallbackData(btn.callback_data).view;
          assertValidMarkup(next.replyMarkup, `cb:${btn.callback_data}`);
        }
      }
    }
  });

  it('handles rule-based keywords and returns exact fallback message for unknown input', () => {
    assert.match(handleTextMessage('hello', 'en').text, /Welcome to SmartScaleTech/);
    assert.match(handleTextMessage('ats score check', 'en').text, /ATS Resume Checker/);
    assert.match(handleTextMessage('resume writing', 'en').text, /ATS Resume Writing/);
    assert.match(handleTextMessage('python course', 'en').text, /Python Backend Development/);
    assert.match(handleTextMessage('pricing details', 'en').text, /Career Starter/);

    const fallback = handleTextMessage('zxqv random unrecognized text', 'en');
    assert.equal(
      fallback.text,
      'Thank you for contacting SmartScaleTech. Please select one of the options below so we can assist you better.'
    );
    assertValidMarkup(fallback.replyMarkup, 'fallback');
  });

  it('protects customer privacy by declining direct uploads and pasted contact info', () => {
    const docView = handleIncomingMessage({
      message_id: 1,
      chat: { id: 100, type: 'private' },
      document: { file_id: 'abc', file_name: 'resume.pdf' },
    });
    assert.match(docView.text, /do not upload resumes/i);

    const phoneView = handleIncomingMessage({
      message_id: 2,
      chat: { id: 100, type: 'private' },
      text: 'call me on +91 9876543210',
    });
    assert.match(phoneView.text, /do not upload resumes/i);
  });

  it('preserves existing query parameters when appending UTM tracking', () => {
    const url = buildWebsiteUrl('/request-service', {
      extraParams: { service: 'web-development' },
      hash: 'form',
    });
    const parsed = new URL(url);
    assert.equal(parsed.searchParams.get('service'), 'web-development');
    assert.equal(parsed.searchParams.get('utm_source'), 'telegram');
    assert.equal(parsed.searchParams.get('utm_medium'), 'bot');
    assert.equal(parsed.searchParams.get('utm_campaign'), 'organic_leads');
    assert.equal(parsed.hash, '#form');
  });
});

describe('SmartScaleTech Telegram Bot security & webhook lifecycle', () => {
  it('verifies webhook secret token strictly and escapes HTML safely', () => {
    assert.equal(verifyWebhookSecret(undefined, 'secret1234567890').ok, false);
    assert.equal(verifyWebhookSecret('wrong', 'secret1234567890').ok, false);
    assert.equal(verifyWebhookSecret('secret1234567890', '').ok, false);
    assert.equal(verifyWebhookSecret('secret1234567890', 'secret1234567890').ok, true);
    assert.equal(verifyWebhookSecret('secret1234567890', '"secret1234567890"').ok, true);
    assert.equal(verifyWebhookSecret('secret1234567890', "'secret1234567890'").ok, true);

    assert.equal(
      escapeHtml('<script>alert("x&y")</script>'),
      '&lt;script&gt;alert(&quot;x&amp;y&quot;)&lt;/script&gt;'
    );
    assert.equal(isBotEnabled({ TELEGRAM_BOT_ENABLED: 'false' }), false);
    assert.equal(isBotEnabled({ TELEGRAM_BOT_ENABLED: 'true' }), true);
    assert.equal(isBotEnabled({}), true);
  });

  it('rejects unauthorized POST webhook calls and serves safe GET health check', async () => {
    let statusCode = 0;
    let body: Record<string, unknown> = {};
    const res = {
      status(code: number) {
        statusCode = code;
        return res;
      },
      json(data: Record<string, unknown>) {
        body = data;
      },
    };

    await handleTelegramWebhook({ method: 'GET' }, res, {
      TELEGRAM_BOT_ENABLED: 'true',
      TELEGRAM_BOT_TOKEN: 'dummy-token',
      TELEGRAM_WEBHOOK_SECRET: 'dummy-secret-123456',
    });
    assert.equal(statusCode, 200);
    assert.equal(body.bot, '@SmartScaleTechBot');
    assert.equal(body.configured, true);
    assert.ok(!JSON.stringify(body).includes('dummy-token'));

    await handleTelegramWebhook(
      { method: 'POST', headers: { 'x-telegram-bot-api-secret-token': 'bad' }, body: { update_id: 1 } },
      res,
      { TELEGRAM_BOT_TOKEN: 'dummy-token', TELEGRAM_WEBHOOK_SECRET: 'good-secret-123456' }
    );
    assert.equal(statusCode, 401);

    await handleTelegramWebhook(
      { method: 'POST', headers: {}, body: { update_id: 1 } },
      res,
      { TELEGRAM_BOT_ENABLED: 'false', TELEGRAM_BOT_TOKEN: 'dummy-token', TELEGRAM_WEBHOOK_SECRET: 'good-secret' }
    );
    assert.equal(statusCode, 200);
    assert.equal(body.disabled, true);
  });
});
