CREATE TABLE IF NOT EXISTS certificates (
  certificate_id VARCHAR(80) PRIMARY KEY,
  student_name VARCHAR(160) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  issue_date DATE NOT NULL,
  course VARCHAR(200) NOT NULL,
  duration VARCHAR(80) NOT NULL,
  verification_url TEXT NOT NULL,
  CONSTRAINT certificates_date_order CHECK (start_date <= end_date AND end_date <= issue_date)
);

INSERT INTO certificates (
  student_name, certificate_id, start_date, end_date, issue_date, course, duration, verification_url
) VALUES (
  'Vamshi Polishetti', 'SST-PY-2026-0001', '2026-09-01', '2026-12-01', '2026-12-11',
  'Python Programming Course', '3 Months',
  'https://smartscaletech.vercel.app/verify/SST-PY-2026-0001'
)
ON CONFLICT (certificate_id) DO NOTHING;
