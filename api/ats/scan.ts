import {
  buildGatedATSResponse,
  scanResumeText,
  scanResumeVsJD,
} from '../../src/lib/atsScanner.js';

interface VercelLikeRequest {
  method?: string;
  body?: unknown;
}

interface VercelLikeResponse {
  setHeader?(name: string, value: string): void;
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

export default function handler(req: VercelLikeRequest, res: VercelLikeResponse): void {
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
    const mode = payload.mode === 'jd' ? 'jd' : 'role';
    const resumeText =
      typeof payload.resumeText === 'string' ? payload.resumeText.trim().slice(0, 30000) : '';
    const role =
      typeof payload.role === 'string'
        ? payload.role.trim().slice(0, 160)
        : 'Full-Stack Developer (MERN / MEAN)';
    const jobDescription =
      typeof payload.jobDescription === 'string'
        ? payload.jobDescription.trim().slice(0, 30000)
        : '';

    if (!resumeText) {
      res.status(400).json({ error: 'Resume text is required' });
      return;
    }
    if (mode === 'jd' && !jobDescription) {
      res.status(400).json({ error: 'Job description is required for JD comparison' });
      return;
    }

    const rawResult =
      mode === 'jd'
        ? scanResumeVsJD(resumeText, jobDescription, role)
        : scanResumeText(resumeText, role);

    const gated = buildGatedATSResponse(
      rawResult,
      mode === 'jd' ? 'Job Description' : role,
      resumeText
    );

    res.setHeader?.('Cache-Control', 'no-store');
    res.status(200).json(gated as unknown as Record<string, unknown>);
  } catch (err) {
    console.error('[ATS Scan Error]', err instanceof Error ? err.message : 'Unknown error');
    res.status(500).json({ error: 'Unable to run ATS diagnostic right now.' });
  }
}
