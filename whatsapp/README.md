# SmartScaleTech WhatsApp Bot (Free-Tier Cloud API Edition)

Isolated, zero-dependency, rule-based WhatsApp bot sharing the **exact same website**, Vercel hosting (`https://smartscaletech.vercel.app/api/whatsapp/webhook`), `src/data/*` catalogs, and English/Telugu/Hindi copy already built for `@SmartScaleTechBot` on Telegram.

No database, no generative AI API costs, and no changes to existing website UI, pricing, SEO, or inquiry workflows.

---

## Honest Truth About "Free" on WhatsApp

Unlike Telegram (which is free and unlimited via `@BotFather`), WhatsApp does **not** offer an official unlimited free bot API. Here are your real options:

### 1. Official Meta WhatsApp Cloud API (Recommended — Implemented Here)
- **₹0 API fee** and **free incoming messages**.
- **1,000 free service messages per month** per business phone number (non-template replies inside the 24-hour window after a customer messages you first).
- **Free entry-point window (up to 72 hours)** when a user starts a chat from a Click-to-WhatsApp ad.
- **How this module stays free:** It **only** sends `text` and `interactive` service replies inside the 24-hour window. It intentionally contains **no outbound template (`marketing`, `utility`, or `authentication`) sender**, so it cannot send paid template blasts.
- Once a number exceeds 1,000 service replies in a calendar month, Meta bills additional replies at its standard per-message market rate. Always review Meta's latest pricing before scaling.

### 2. Why Unofficial "100% Free" Libraries Are Avoided
Tools like `whatsapp-web.js` or Baileys automate WhatsApp Web via QR code. They:
- Cannot run on Vercel serverless (require a continuously running server/PC).
- Violate WhatsApp's Terms of Service and risk **permanent phone number bans**.

---

## Free Setup Steps (Meta Developers)

1. Go to [Meta for Developers](https://developers.facebook.com/) → **Create App** → choose **Business** → add the **WhatsApp** product.
2. In **WhatsApp → API Setup**, you get a **free test phone number** immediately for testing (and later you can attach a dedicated business number — note a regular WhatsApp phone app number generally cannot run Cloud API simultaneously without coexistence setup).
3. Copy these values into **Vercel → Project Settings → Environment Variables** (never commit them to Git):
   - `WHATSAPP_BOT_ENABLED=true`
   - `WHATSAPP_ACCESS_TOKEN=<permanent system user token from Meta Business Settings>`
   - `WHATSAPP_PHONE_NUMBER_ID=<Phone Number ID from API Setup>`
   - `WHATSAPP_APP_SECRET=<App Secret from App Settings → Basic>`
   - `WHATSAPP_VERIFY_TOKEN=<any random 32+ char string you create>`
   - `WHATSAPP_API_VERSION=v23.0` (optional)
4. Push & redeploy to Vercel.
5. In **WhatsApp → Configuration → Webhook**:
   - **Callback URL:** `https://smartscaletech.vercel.app/api/whatsapp/webhook`
   - **Verify Token:** exact value you set in `WHATSAPP_VERIFY_TOKEN`
   - Click **Verify and Save**, then subscribe to the **`messages`** webhook field.

---

## Health Check & Disabling

- **Health check:** `GET https://smartscaletech.vercel.app/api/whatsapp/webhook` returns `{ ok: true, enabled, configured, mode: "free-tier-service-replies-only" }` with no secrets exposed.
- **Instant disable:** Set `WHATSAPP_BOT_ENABLED=false` in Vercel.
- **Full removal:** Delete `whatsapp/`, `api/whatsapp/`, and remove the `/api/whatsapp/webhook` mount in `server.ts`.

---

## Security Safeguards

- Strict `GET` `hub.verify_token` check using constant-time comparison.
- Fail-closed `POST` `X-Hub-Signature-256` HMAC-SHA256 verification against raw request bytes (`128 KB` cap).
- Zero hardcoded tokens, secrets, or phone numbers in logs.
- Privacy guard declines uploaded resumes/documents/media/contacts/emails/phone numbers and directs users to the browser-based free tools and secure inquiry form.

---

## Verification

```bash
node --import tsx --test whatsapp/tests/whatsapp.test.ts
npm test
npm run lint
npm run build
```
