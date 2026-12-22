import { GoogleGenAI } from '@google/genai';
import { cleanField } from '../_lib/mailer.js';

interface VercelLikeRequest {
  method?: string;
  body?: unknown;
}

interface VercelLikeResponse {
  status(code: number): VercelLikeResponse;
  json(payload: Record<string, unknown>): void;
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

const SYSTEM_INSTRUCTION = `You are the official sst chatbot for SmartScaleTech based in Hitech City, Hyderabad.
SmartScaleTech is a premier digital branding, career engineering, and web development agency helping job seekers, students, and businesses grow.

Latest Agency Details, Pricing & Tools:
- Location: Hitech City, Hyderabad, Telangana, India.
- WhatsApp Direct Contact: +91 90008 59695 (Founder Vamshi replies within 5 minutes!).
- Email: smartscaletechforyou@gmail.com
- Standard Turnaround Time: 24 to 48 hours for resumes/profiles; 3–5 working days for standard five-page websites (advanced websites, custom web apps, AI integrations and API development depend on scope and complexity).
- Confidentiality: We NEVER ask for your LinkedIn, Naukri, or GitHub passwords — everything is delivered ready-to-paste or with full source code ownership.

Official Bundles (with automatic bundle discounts):
  * Career Starter Bundle: ₹899 (Save ₹147 off ₹1,046) — ATS Resume (Word + PDF) + LinkedIn Optimization + Naukri & Indeed Setup + GitHub Profile Audit + unlimited revisions.
  * Portfolio Launch Bundle (Most Popular): ₹1,999 (Save ₹247 off ₹2,246) — Custom Animated Portfolio Website + ATS Resume + LinkedIn & GitHub Setup + Free Cloud Deployment (₹0/mo hosting) + Google SEO + Full Source Code.
  * Business Web Bundle: ₹4,999 (Save ₹499 off ₹5,498) — 5 Custom Responsive Pages + WhatsApp Lead Capture + Technical SEO & Google Search Console/Maps Setup + Performance Audit + Free Cloud Hosting + 30 Days Support.
  * Custom Package Builder (/custom-package-builder): Pick any 2+ services to unlock 10% off (2 items), 15% off (3-4 items), or 20% off (5+ items) automatically.

Individual Services (19 total):
  * Exclusive Startup Launch Offer — Career & Job Portals: ATS Resume ₹239 (save ₹60 off ₹299), Cover Letter ₹159 (save ₹40 off ₹199), GitHub Audit ₹319 (save ₹80 off ₹399), LinkedIn Makeover ₹319 (save ₹80 off ₹399), Naukri & Indeed ₹239 (save ₹60 off ₹299), Mock Interview ₹479 (save ₹120 off ₹599; 2 scheduled sessions · 90 minutes total), Salary Negotiation ₹399 (save ₹100 off ₹499).
  * Tech & Projects: Personal Portfolio ₹2,399 (save ₹600 off ₹2,999), Final Year Projects from ₹3,999 (save ₹1,000 off ₹4,999).
  * Web & Engineering: Business/SaaS Website from ₹7,999 (save ₹2,000 off ₹9,999), UI/UX ₹3,199 (save ₹800 off ₹3,999), API Development ₹3,999 (save ₹1,000 off ₹4,999), Cloud/DevOps ₹3,199 (save ₹800 off ₹3,999), AI Integration ₹6,399 (save ₹1,600 off ₹7,999).
  * Marketing & Brand: Technical SEO ₹2,399 (save ₹600 off ₹2,999), Content Strategy ₹1,599 (save ₹400 off ₹1,999), Ad Campaign Setup ₹2,399 (save ₹600 off ₹2,999), Brand Identity ₹1,999 (save ₹500 off ₹2,499).
  * Optional Add-Ons: Express Priority Turnaround ₹399 (save ₹100 off ₹499), Additional Role/JD Resume Variant ₹159 (save ₹40 off ₹199), Custom Domain & DNS Configuration Support ₹399 (save ₹100 off ₹499).

5 Free Interactive Tools on Our Website:
  * Free ATS Resume Checker & Job Description Matcher (/free-ats-resume-checker)
  * Free LinkedIn & Naukri Headline Generator (/linkedin-headline-generator)
  * 60-Second Job Readiness Audit (/job-readiness-audit)
  * Custom Package & Price Estimator (/custom-package-builder)
  * Service Proposal Request Form (/request-service)

Tone & Instructions:
- Keep answers concise, structured with bullet points, practical, and strictly truthful.
- Include internal markdown links when helpful.
- Invite visitors to message founder Vamshi on WhatsApp (+91 90008 59695) for a quick reply.`;

function getDomainFallbackReply(message: string): string {
  const q = message.toLowerCase();
  if (q.includes('headline') || q.includes('about section')) {
    return `Try our **[Free LinkedIn & Naukri Headline Generator](/linkedin-headline-generator)**! Pick your role preset and core stack to generate 4 recruiter-searchable headlines (under 220 chars) plus a matching About section starter in seconds.\n\nWant a full profile rewrite + custom tech banner? It is ~~₹399~~ ₹319 (save ₹80) or included in **Career Starter** (~~₹1,046~~ ₹899, save ₹147).`;
  }
  if (q.includes('readiness') || q.includes('audit') || q.includes('no calls') || q.includes('interview call') || q.includes('not getting')) {
    return `Not getting callbacks? Take our **[60-Second Job Readiness Audit](/job-readiness-audit)**!\n\nIt checks 6 hiring bottlenecks—ATS structure, STAR metrics, LinkedIn headline, Naukri completeness, GitHub/portfolio proof, and interview prep—and gives you an instant 0–100 action plan.`;
  }
  if (q.includes('bundle') || q.includes('custom') || q.includes('calculator') || q.includes('discount') || q.includes('estimator')) {
    return `Use our **[Custom Package Builder](/custom-package-builder)** to pick only what you need and unlock automatic discounts:\n\n• **2 Services**: **10% off**\n• **3–4 Services**: **15% off**\n• **5+ Services**: **20% off**\n\nOr pick a ready bundle: **Career Starter** (~~₹1,046~~ ₹899, save ₹147), **Portfolio Launch** (~~₹2,246~~ ₹1,999, save ₹247), or **Business Web** (~~₹5,498~~ ₹4,999, save ₹499).`;
  }
  if (q.includes('final year') || q.includes('b.tech') || q.includes('m.tech') || q.includes('mca') || q.includes('viva') || q.includes('college project')) {
    return `Our **Final Year Projects** start at ~~₹4,999~~ ₹3,999 (save ₹1,000) and cover B.Tech, M.Tech, and MCA builds in Python, Java, MERN, Cloud & AI/ML.\n\nYou get working source code, database design, university-formatted project report, presentation deck, cloud demo deployment, and 1-on-1 viva preparation.\n\nExplore domain ideas on [Final Year Projects](/final-year-projects) or message Vamshi on WhatsApp (+91 90008 59695)!`;
  }
  if (q.includes('portfolio') || q.includes('website') || q.includes('web dev') || q.includes('business web') || q.includes('saas') || q.includes('api') || q.includes('devops') || q.includes('ai integration')) {
    return `Here are our latest web & engineering packages:\n\n• **Portfolio Website**: ~~₹2,999~~ ₹2,399 (save ₹600), or **Portfolio Launch**: ~~₹2,246~~ ₹1,999 (save ₹247)\n• **Business Web + SEO Bundle**: ~~₹5,498~~ ₹4,999 (save ₹499; 5 custom pages, WhatsApp leads, Search Console & cloud hosting setup)\n• **Engineering Services**: UI/UX ~~₹3,999~~ ₹3,199 (save ₹800), API Development ~~₹4,999~~ ₹3,999 (save ₹1,000), Cloud/DevOps ~~₹3,999~~ ₹3,199 (save ₹800), AI Chatbot Integration ~~₹7,999~~ ₹6,399 (save ₹1,600)\n\nCustomize yours on the **[Custom Package Builder](/custom-package-builder)**!`;
  }
  if (q.includes('naukri') || q.includes('github') || q.includes('interview') || q.includes('salary') || q.includes('cover letter')) {
    return `Beyond resumes, we also offer standalone career upgrades:\n\n• **Role-Tailored Cover Letter**: ~~₹199~~ ₹159 (save ₹40)\n• **GitHub README & Repo Audit**: ~~₹399~~ ₹319 (save ₹80)\n• **Naukri & Indeed Optimization**: ~~₹299~~ ₹239 (save ₹60)\n• **1-on-1 Mock Interview Coaching**: ~~₹599~~ ₹479 (save ₹120; 2 scheduled sessions · 90 minutes total)\n• **Salary & Offer Negotiation Strategy**: ~~₹499~~ ₹399 (save ₹100)\n\nCombine any 2+ on the **[Custom Package Builder](/custom-package-builder)** to save an additional 10%–20%!`;
  }
  if (q.includes('request') || q.includes('form') || q.includes('proposal')) {
    return `You can submit your exact requirement via our **[Service Proposal Request Form](/request-service)** (₹0 upfront).\n\nYour request routes directly to founder Vamshi on WhatsApp (+91 90008 59695) and email (smartscaletechforyou@gmail.com)!`;
  }
  if (q.includes('contact') || q.includes('whatsapp') || q.includes('call') || q.includes('phone') || q.includes('book') || q.includes('reach') || q.includes('number') || q.includes('password') || q.includes('confidential')) {
    return `You can connect directly with founder Vamshi on WhatsApp at **+91 90008 59695** (9 AM–9 PM IST).\n\n🔒 **100% Confidential**: We never ask for your LinkedIn, Naukri, or GitHub passwords—we deliver ready-to-paste copy and full source code directly to you.`;
  }
  if (q.includes('price') || q.includes('cost') || q.includes('package') || q.includes('charge') || q.includes('fee')) {
    return `Here are our latest official bundle prices (with built-in savings):\n\n• **Career Starter**: ~~₹1,046~~ **₹899** *(save ₹147 — ATS Resume + LinkedIn + Naukri + GitHub)*\n• **Portfolio Launch (Popular)**: ~~₹2,246~~ **₹1,999** *(save ₹247 — Animated Portfolio + ATS Resume + LinkedIn + GitHub + Free Hosting)*\n• **Business Web + SEO**: ~~₹5,498~~ **₹4,999** *(save ₹499 — 5-Page Business Site + Search Console + WhatsApp Capture)*\n\nSingle services start from ~~₹199~~ **₹159** (save ₹40), or build your own mix for up to **20% off** in our **[Custom Package Builder](/custom-package-builder)**!`;
  }
  if (/\bats\b/i.test(q) || q.includes('score') || q.includes('checker') || q.includes('scanner') || q.includes('workday') || q.includes('jd') || q.includes('job description')) {
    return `Most ATS systems (Workday, Greenhouse, Taleo, Naukri) filter out resumes with multi-column tables, graphics, or missing JD keywords.\n\nTest your current resume right now in our **[Free ATS Resume & JD Match Checker](/free-ats-resume-checker)**—paste your resume AND any Job Description to spot missing keywords and STAR metrics immediately!`;
  }
  if (q.includes('time') || q.includes('fast') || q.includes('turnaround') || q.includes('duration') || q.includes('deliver') || q.includes('revision') || q.includes('sample')) {
    return `• **Resumes, LinkedIn, Naukri & GitHub**: **24–48 hours**\n• **Websites**: **3–5 working days** for standard five-page websites; complex web apps, AI integrations, and APIs depend on scope and complexity.\n• **Revisions**: Unlimited revisions on career profiles until you are interview-ready\n\nYou can also preview a real sample on the homepage or message us on WhatsApp (+91 90008 59695)!`;
  }
  if (q.includes('linkedin')) {
    return `Our **LinkedIn Profile Makeover** is ~~₹399~~ ₹319 (save ₹80) and includes a recruiter-SEO headline, story-driven About summary, quantified role bullets, 50 searchable skills, and a custom tech banner—delivered ready-to-paste with zero password access needed.\n\nTry our **[Free LinkedIn Headline Generator](/linkedin-headline-generator)** right now!`;
  }
  if (q.includes('hyderabad') || q.includes('location') || q.includes('office') || q.includes('hitech')) {
    return `SmartScaleTech is based in **Hitech City, Hyderabad** (serving Hyderabad candidates locally as well as professionals across India and globally online)!`;
  }
  return `Hello! I'm your **sst chatbot** from Hitech City, Hyderabad.\n\nI can help you explore:\n• **[Free ATS & JD Match Checker](/free-ats-resume-checker)** (Role scan + Job Description match)\n• **[Free LinkedIn Headline Generator](/linkedin-headline-generator)** & **[60-Sec Job Readiness Audit](/job-readiness-audit)**\n• **Startup Launch Bundles**: Career Starter (~~₹1,046~~ ₹899, save ₹147), Portfolio Launch (~~₹2,246~~ ₹1,999, save ₹247), Business Web (~~₹5,498~~ ₹4,999, save ₹499)\n• **[Custom Package Builder](/custom-package-builder)** (save **10%–20%** automatically)\n\nAsk me anything or tap a quick topic below!`;
}

export default async function handler(req: VercelLikeRequest, res: VercelLikeResponse): Promise<void> {
  if ((req.method ?? '').toUpperCase() !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const body = parseBodyIfNeeded(req.body);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Invalid request payload' });
      return;
    }

    const payload = body as Record<string, unknown>;
    const message = cleanField(payload.message, 1500);
    const history = payload.history;
    if (!message) {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
        if (Array.isArray(history)) {
          for (const h of history.slice(-6)) {
            if (h && typeof h === 'object' && (h.role === 'user' || h.role === 'model')) {
              const entryText = cleanField(
                (h as Record<string, unknown>).text ?? (h as Record<string, unknown>).content,
                1000
              );
              if (entryText) {
                contents.push({ role: h.role, parts: [{ text: entryText }] });
              }
            }
          }
        }
        contents.push({ role: 'user', parts: [{ text: message }] });

        const timeoutPromise = new Promise<null>((resolve) =>
          setTimeout(() => resolve(null), 2500)
        );
        const apiCall = ai.models
          .generateContent({
            model: 'gemini-3.8-flash',
            contents,
            config: { systemInstruction: SYSTEM_INSTRUCTION, temperature: 0.7 },
          })
          .catch(() => null);

        const response = await Promise.race([apiCall, timeoutPromise]);
        if (response && response.text) {
          res.status(200).json({ reply: response.text });
          return;
        }
      } catch {
        // Fall through to deterministic domain fallback
      }
    }

    res.status(200).json({ reply: getDomainFallbackReply(message) });
  } catch {
    console.error('[Agent Chat Error] Failed to process agent request');
    res.status(500).json({ error: 'Internal server error processing agent request' });
  }
}
