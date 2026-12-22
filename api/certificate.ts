import { Pool } from 'pg';

interface ApiRequest {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
}

interface ApiResponse {
  status(code: number): ApiResponse;
  json(body: Record<string, unknown>): void;
}

interface CertificateRow {
  student_name: string;
  certificate_id: string;
  start_date: string;
  end_date: string;
  issue_date: string;
  course: string;
  duration: string;
  verification_url: string;
}

interface QueryableDb {
  query<T>(text: string, values?: unknown[]): Promise<{ rows: T[] }>;
  end?: () => Promise<void>;
}

let pool: QueryableDb | undefined;

function cleanEnv(value: string | undefined): string {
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

function getPool(): QueryableDb {
  if (pool) return pool;
  const connectionString = cleanEnv(process.env.DATABASE_URL);
  if (!connectionString) {
    console.warn('[AI Studio] DATABASE_URL not configured — pg mock active');
    pool = { query: async () => ({ rows: [] }) };
    return pool;
  }

  const sslFlag = cleanEnv(process.env.DATABASE_SSL).toLowerCase();
  const disableSsl =
    sslFlag === 'false' ||
    sslFlag === '0' ||
    /sslmode=disable/i.test(connectionString);

  try {
    pool = new Pool({
      connectionString,
      // Hosted PostgreSQL providers commonly require TLS. Local development or
      // sslmode=disable URLs can use an unencrypted connection.
      ssl: disableSsl ? false : { rejectUnauthorized: false },
      max: 5,
      connectionTimeoutMillis: 5000,
    });
  } catch {
    console.warn('[AI Studio] DB not connected — mock active');
    pool = { query: async () => ({ rows: [] }) };
  }
  return pool;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const rawId = req.query?.certificate_id;
  const certificateId = Array.isArray(rawId) ? rawId[0] : rawId;
  if (!certificateId || !/^[A-Za-z0-9-]{1,80}$/.test(certificateId)) {
    return res.status(400).json({ error: 'A valid certificate ID is required' });
  }

  try {
    const result = await getPool().query<CertificateRow>(
      `SELECT student_name, certificate_id,
              to_char(start_date, 'YYYY-MM-DD') AS start_date,
              to_char(end_date, 'YYYY-MM-DD') AS end_date,
              to_char(issue_date, 'YYYY-MM-DD') AS issue_date,
              course, duration, verification_url
       FROM certificates WHERE certificate_id = $1 LIMIT 1`,
      [certificateId],
    );
    if (!result.rows[0]) return res.status(404).json({ error: 'Certificate not found' });
    return res.status(200).json({ certificate: result.rows[0] });
  } catch (error) {
    const err = error as { code?: string; message?: string };
    console.error('[Certificate Lookup Error]', {
      code: err?.code ?? 'UNKNOWN',
      message: typeof err?.message === 'string' ? err.message.slice(0, 200) : 'Database error',
    });
    const stalePool = pool;
    pool = undefined;
    if (stalePool?.end) {
      await stalePool.end().catch(() => {});
    }
    return res.status(503).json({ error: 'Certificate verification is temporarily unavailable' });
  }
}
