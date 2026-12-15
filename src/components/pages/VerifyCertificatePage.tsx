import { useEffect, useState } from 'react';
import { BadgeCheck, Printer } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useParams } from 'react-router-dom';
import { SEO } from '../../lib/seo';

interface Certificate {
  student_name: string;
  certificate_id: string;
  start_date: string;
  end_date: string;
  issue_date: string;
  course: string;
  duration: string;
  verification_url: string;
}

type LookupState =
  | { status: 'loading' }
  | { status: 'found'; certificate: Certificate }
  | { status: 'missing' }
  | { status: 'error' };

const certificateRequests = new Map<string, Promise<Certificate | null>>();

function fetchCertificate(certificateId: string): Promise<Certificate | null> {
  const pending = certificateRequests.get(certificateId);
  if (pending) return pending;

  const request = fetch(`/api/certificate?certificate_id=${encodeURIComponent(certificateId)}`)
    .then(async (response) => {
      if (response.status === 404) return null;
      if (!response.ok) throw new Error('Certificate service unavailable');
      const data = await response.json() as { certificate: Certificate };
      return data.certificate;
    })
    .finally(() => {
      if (certificateRequests.get(certificateId) === request) certificateRequests.delete(certificateId);
    });

  certificateRequests.set(certificateId, request);
  return request;
}

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

function displayDate(value: string): string {
  return dateFormatter.format(new Date(`${value}T00:00:00`));
}

function CertificateArtwork({ certificate }: { certificate: Certificate }) {
  // The original ReportLab certificate uses A4 landscape points as its canvas.
  // Keep those same dimensions and baselines so the browser version follows
  // the generated PDF instead of reflowing the artwork like a web card.
  const width = 841.89;
  const height = 595.28;
  const middle = width / 2;
  const y = (value: number) => height - value;
  const points = (coords: Array<[number, number]>) => coords.map(([x, py]) => `${x},${y(py)}`).join(' ');
  const fit = (value: string, maximum: number, box: number) =>
    Math.min(maximum, box / Math.max(value.length * 0.53, 1));
  const coursePeriod = `${displayDate(certificate.start_date)} - ${displayDate(certificate.end_date)}`;
  const awardLine = `Awarded by SmartScaleTech in recognition of the successful completion of the ${certificate.duration} ${certificate.course} training program.`;
  const awardSize = fit(awardLine, 15, 710);
  const studentSize = fit(certificate.student_name, 46, 630);
  const courseSize = fit(certificate.course, 26, 450);
  const sealCenterX = 205;
  const sealCenterY = 160;
  const sealDiameter = 33 * 72 / 25.4;
  const medalCenterX = 392;
  const medalCenterY = 148.5;
  const medalSize = 38 * 72 / 25.4;
  const signatureX = 610;
  const qrCenterX = 758;
  const qrSize = 72;
  const certificateId = encodeURIComponent(certificate.certificate_id);
  const customUrl = certificate.verification_url?.replaceAll('{certificate_id}', certificateId);
  const verificationUrl = customUrl?.startsWith('https://')
    ? customUrl
    : `https://smartscaletech.vercel.app/verify/${certificateId}`;

  return (
    <svg
      id="certificate-print"
      role="img"
      aria-label={`Certificate of completion awarded to ${certificate.student_name} for ${certificate.course}`}
      viewBox={`0 0 ${width} ${height}`}
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto block w-full min-w-[760px] max-w-[1120px] bg-[#FAF5E9] text-[#161411] shadow-xl print:shadow-none"
    >
      <rect width={width} height={height} fill="#FAF5E9" />
      <rect x="10" y="10" width={width - 20} height={height - 20} fill="none" stroke="#161411" strokeWidth="1.8" />
      <rect x="16" y="16" width={width - 32} height={height - 32} fill="none" stroke="#161411" strokeWidth="0.65" />

      {[false, true].map((flip) => {
        const transform = (px: number, py: number): [number, number] => flip ? [width - px, height - py] : [px, py];
        const first = [transform(4, height - 4), transform(112, height - 4), transform(4, height - 112)];
        const second = [transform(119, height - 4), transform(138, height - 4), transform(4, height - 138), transform(4, height - 119)];
        return <g key={String(flip)} fill="#B94D12"><polygon points={first.map(([px, py]) => `${px},${height - py}`).join(' ')} /><polygon points={second.map(([px, py]) => `${px},${height - py}`).join(' ')} /></g>;
      })}

      {[false, true].map((flip) => Array.from({ length: 3 }, (_, index) => {
        let coords: Array<[number, number]> = [
          [17, 390 - index * 13], [30, 390 - index * 13],
          [47, 407 - index * 13], [74 + index * 8, 407 - index * 13],
        ];
        if (flip) coords = coords.map(([px, py]) => [width - px, height - py + 100]);
        const mapped = coords.map(([px, py]) => [px, height - py] as [number, number]);
        const last = mapped[mapped.length - 1];
        return <g key={`${flip}-${index}`} fill="none" stroke="#E8B78E" strokeWidth="0.7">
          <polyline points={mapped.map(([px, py]) => `${px},${py}`).join(' ')} />
          <circle cx={last[0]} cy={last[1]} r="2.3" />
        </g>;
      }))}

      <text x={middle} y={y(548)} textAnchor="middle" fontFamily="Times New Roman, serif" fontSize="35" fontWeight="bold">
        <tspan fill="#161411">SmartScale</tspan><tspan fill="#B94D12">Tech</tspan>
      </text>
      <line x1={middle - 34} y1={y(535)} x2={middle + 34} y2={y(535)} stroke="#B94D12" strokeWidth="2.5" />
      <text x={middle} y={y(494)} textAnchor="middle" fill="#161411" fontFamily="Times New Roman, serif" fontSize="34" fontWeight="bold">CERTIFICATE OF COMPLETION</text>
      <line x1={middle - 180} y1={y(474)} x2={middle - 24} y2={y(474)} stroke="#B94D12" />
      <line x1={middle + 24} y1={y(474)} x2={middle + 180} y2={y(474)} stroke="#B94D12" />
      <text x={middle} y={y(468)} textAnchor="middle" fill="#B94D12" fontFamily="Arial, sans-serif" fontSize="19" fontWeight="bold">&lt;/&gt;</text>
      <text x={middle} y={y(439)} textAnchor="middle" fill="#161411" fontFamily="Times New Roman, serif" fontSize="18">This is to certify that</text>
      <text x={middle} y={y(386)} textAnchor="middle" fill="#161411" fontFamily="Times New Roman, serif" fontSize={studentSize} fontWeight="bold">{certificate.student_name}</text>
      <line x1={middle - 245} y1={y(370)} x2={middle + 245} y2={y(370)} stroke="#B94D12" />
      <text x={middle} y={y(346)} textAnchor="middle" fill="#161411" fontFamily="Times New Roman, serif" fontSize="18">has successfully completed the</text>
      <polygon points={points([[middle - 250, 295], [middle + 235, 295], [middle + 250, 330], [middle - 235, 330]])} fill="#B94D12" />
      <text x={middle} y={y(306)} textAnchor="middle" fill="#FAF5E9" fontFamily="Times New Roman, serif" fontSize={courseSize} fontWeight="bold">{certificate.course}</text>
      <text x={middle} y={y(272)} textAnchor="middle" fill="#161411" fontFamily="Times New Roman, serif" fontSize="18" fontWeight="bold">Duration: {certificate.duration}</text>
      <text x={middle} y={y(246)} textAnchor="middle" fill="#161411" fontFamily="Times New Roman, serif" fontSize={awardSize}>{awardLine}</text>

      <text x="165" y={y(218)} textAnchor="middle" fill="#161411" fontFamily="Arial, sans-serif" fontSize="12"><tspan fontWeight="bold">Certificate ID: </tspan>{certificate.certificate_id}</text>
      <text x={middle} y={y(218)} textAnchor="middle" fill="#161411" fontFamily="Arial, sans-serif" fontSize="12"><tspan fontWeight="bold">Course Period: </tspan>{coursePeriod}</text>
      <text x={width - 150} y={y(218)} textAnchor="middle" fill="#161411" fontFamily="Arial, sans-serif" fontSize="12"><tspan fontWeight="bold">Date of Issue: </tspan>{displayDate(certificate.issue_date)}</text>
      <line x1="294" y1={y(210)} x2="294" y2={y(231)} stroke="#B94D12" />
      <line x1="555" y1={y(210)} x2="555" y2={y(231)} stroke="#B94D12" />

      <image href="/certificate-assets/training-seal.webp" x={sealCenterX - sealDiameter / 2} y={y(sealCenterY + sealDiameter / 2)} width={sealDiameter} height={sealDiameter} preserveAspectRatio="xMidYMid meet" opacity="0.95" transform={`rotate(-7 ${sealCenterX} ${y(sealCenterY)})`} />
      <image href="/certificate-assets/completion-medal.webp" x={medalCenterX - medalSize / 2} y={y(medalCenterY + medalSize / 2)} width={medalSize} height={medalSize} preserveAspectRatio="xMidYMid meet" />
      <image href="/certificate-assets/vamshi-signature.png" x={signatureX - 90} y={y(133 + 55)} width="180" height="55" preserveAspectRatio="xMidYMid meet" />
      <line x1={signatureX - 90} y1={y(125)} x2={signatureX + 90} y2={y(125)} stroke="#161411" strokeWidth="1" />
      <text x={signatureX} y={y(101)} textAnchor="middle" fill="#161411" fontFamily="Times New Roman, serif" fontSize="16" fontWeight="bold">Vamshi Polishetti</text>
      <text x={signatureX} y={y(86)} textAnchor="middle" fill="#161411" fontFamily="Arial, sans-serif" fontSize="10">Founder &amp; CEO | Python Trainer</text>
      <text x={signatureX} y={y(71)} textAnchor="middle" fill="#161411" fontFamily="Arial, sans-serif" fontSize="10">Authorized Signatory</text>
      <a href={verificationUrl} aria-label="Verify this certificate">
        <QRCodeSVG
          value={verificationUrl}
          x={qrCenterX - qrSize / 2}
          y={y(158 + qrSize / 2)}
          size={qrSize}
          marginSize={4}
          level="M"
        />
        <text x={qrCenterX} y={y(108)} textAnchor="middle" fill="#161411" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="bold">Scan to verify</text>
      </a>
      <text x={sealCenterX} y={y(93)} textAnchor="middle" fill="#B94D12" fontFamily="Times New Roman, serif" fontSize="18" fontWeight="bold">SmartScaleTech</text>
      <text x={sealCenterX} y={y(76)} textAnchor="middle" fill="#161411" fontFamily="Arial, sans-serif" fontSize="10">Training &amp; Course Completion</text>
      <text x={middle} y={y(52)} textAnchor="middle" fill="#161411" fontFamily="Times New Roman, serif" fontSize="17" fontStyle="italic">Build Smart. Scale Beyond.</text>
      <line x1={middle - 184} y1={y(57)} x2={middle - 128} y2={y(57)} stroke="#B94D12" />
      <line x1={middle + 128} y1={y(57)} x2={middle + 184} y2={y(57)} stroke="#B94D12" />
      <a href={verificationUrl}>
        <polygon points={points([[middle - 132, 23], [middle + 120, 23], [middle + 132, 43], [middle - 120, 43]])} fill="#B94D12" />
        <text x={middle} y={y(29)} textAnchor="middle" fill="#FAF5E9" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold">smartscaletech.vercel.app</text>
      </a>
    </svg>
  );
}

export const VerifyCertificatePage = () => {
  const { certificate_id: certificateId = '' } = useParams<{ certificate_id: string }>();
  const [lookup, setLookup] = useState<LookupState>({ status: 'loading' });

  useEffect(() => {
    let active = true;
    setLookup({ status: 'loading' });
    fetchCertificate(certificateId)
      .then((certificate) => {
        if (!active) return;
        setLookup(certificate ? { status: 'found', certificate } : { status: 'missing' });
      })
      .catch(() => {
        if (active) setLookup({ status: 'error' });
      });
    return () => { active = false; };
  }, [certificateId]);

  return (
    <main className="min-h-[70vh] bg-[#F3EEE3] px-4 py-12 sm:px-6 sm:py-16">
      <SEO title="Verify Certificate | Smart Scale Tech" description="Verify a Smart Scale Tech course certificate." path={`/verify/${encodeURIComponent(certificateId)}`} />
      <style>{`@media print {
        @page { size: A4 landscape; margin: 0; }
        html, body, #root { width: 297mm !important; height: 210mm !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; }
        body * { visibility: hidden !important; }
        #certificate-print, #certificate-print * { visibility: visible !important; }
        #certificate-print { position: fixed !important; display: block !important; left: 0 !important; top: 0 !important; width: 297mm !important; height: 210mm !important; max-width: none !important; min-width: 0 !important; margin: 0 !important; padding: 0 !important; box-shadow: none !important; overflow: hidden !important; page-break-before: avoid !important; page-break-after: avoid !important; break-before: avoid-page !important; break-after: avoid-page !important; }
        main { display: block !important; width: 297mm !important; height: 210mm !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; }
        .no-print, header, footer, nav, iframe { display: none !important; }
      }`}</style>
      <div className="mx-auto max-w-6xl">
        {lookup.status === 'missing' && <section role="alert" className="mx-auto mt-12 max-w-2xl rounded-2xl border border-[#D8D3C9] bg-white px-6 py-12 text-center shadow-sm sm:px-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B94414]">Certificate verification</p>
          <h1 className="mt-3 text-3xl font-extrabold text-[#111]">Certificate not found</h1>
          <p className="mt-3 text-[#57534E]">We couldn’t find a certificate with ID <span className="font-mono font-semibold text-[#111]">{certificateId}</span>. Check the ID and try again.</p>
        </section>}
        <header className={`no-print mb-8 text-center ${lookup.status === 'missing' ? 'mt-8' : ''}`}>
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#16845B]/10 text-[#16845B]"><BadgeCheck size={30} /></div>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B94414]">Smart Scale Tech</p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#111] sm:text-4xl">Certificate Verification</h1>
        </header>
        {lookup.status === 'loading' && <p role="status" className="no-print mt-10 text-center text-[#57534E]">Verifying certificate…</p>}
        {lookup.status === 'error' && <p role="alert" className="no-print mt-10 rounded-xl border border-[#D8D3C9] bg-white p-6 text-center text-[#57534E]">Certificate verification is temporarily unavailable. Please try again shortly.</p>}
        {lookup.status === 'found' && <>
          <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 font-semibold text-[#16845B]"><BadgeCheck size={20} /> This certificate is authentic</p>
            <button type="button" onClick={() => window.print()} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#111] px-4 py-2 text-sm font-semibold text-white hover:bg-[#333]"><Printer size={16} /> Print / Save as PDF</button>
          </div>
          <div className="overflow-x-auto pb-4"><CertificateArtwork certificate={lookup.certificate} /></div>
        </>}
      </div>
    </main>
  );
};
