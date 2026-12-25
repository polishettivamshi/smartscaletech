import { handleWhatsAppWebhook } from '../../whatsapp/handler.js';

export const config = {
  api: {
    bodyParser: false,
  },
};

const MAX_BODY_BYTES = 128 * 1024;

interface VercelLikeRequest {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
  rawBody?: Buffer | Uint8Array | string;
  readable?: boolean;
  on?: (event: string, listener: (...args: unknown[]) => void) => void;
  destroy?: () => void;
}

interface VercelLikeResponse {
  status(code: number): VercelLikeResponse;
  json(payload: Record<string, unknown>): void;
  send?(body: string): void;
  setHeader?(name: string, value: string): void;
}

function readRawBodyFromStream(req: VercelLikeRequest): Promise<Buffer | undefined> {
  if (req.rawBody !== undefined) {
    if (typeof req.rawBody === 'string') return Promise.resolve(Buffer.from(req.rawBody, 'utf8'));
    return Promise.resolve(
      Buffer.from(req.rawBody.buffer, req.rawBody.byteOffset, req.rawBody.byteLength)
    );
  }
  if (typeof req.body === 'string') return Promise.resolve(Buffer.from(req.body, 'utf8'));
  if (req.body instanceof Uint8Array) {
    return Promise.resolve(
      Buffer.from(req.body.buffer, req.body.byteOffset, req.body.byteLength)
    );
  }
  if (typeof req.on !== 'function' || req.readable === false) {
    return Promise.resolve(undefined);
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    let settled = false;

    const finish = (err?: Error) => {
      if (settled) return;
      settled = true;
      if (err) reject(err);
      else resolve(Buffer.concat(chunks));
    };

    req.on?.('data', (chunk: unknown) => {
      const buf = Buffer.isBuffer(chunk)
        ? chunk
        : typeof chunk === 'string'
          ? Buffer.from(chunk, 'utf8')
          : chunk instanceof Uint8Array
            ? Buffer.from(chunk.buffer, chunk.byteOffset, chunk.byteLength)
            : Buffer.alloc(0);
      total += buf.length;
      if (total > MAX_BODY_BYTES) {
        req.destroy?.();
        finish(new Error('PAYLOAD_TOO_LARGE'));
        return;
      }
      chunks.push(buf);
    });
    req.on?.('end', () => finish());
    req.on?.('error', () => finish(new Error('STREAM_ERROR')));
  });
}

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  const method = (req.method ?? '').toUpperCase();
  let rawBody: Buffer | undefined;

  if (method === 'POST') {
    try {
      rawBody = await readRawBodyFromStream(req);
    } catch (err) {
      const code = err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
      res.status(code).json({
        ok: false,
        error: code === 413 ? 'Payload too large' : 'Invalid request stream',
      });
      return;
    }
  }

  await handleWhatsAppWebhook(
    {
      method: req.method,
      query: req.query,
      headers: req.headers,
      body: req.body,
      rawBody,
    },
    res,
    process.env
  );
}
