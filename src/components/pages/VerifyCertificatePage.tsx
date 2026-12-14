import { useEffect, useState } from 'react';
import { BadgeCheck, CalendarDays, GraduationCap } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { NotFound } from '../layout/NotFound';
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

type LookupState = { status: 'loading' } | { status: 'found'; certificate: Certificate } | { status: 'missing' } | { status: 'error' };

function displayDate(value: string): string {
  const date = new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

export const VerifyCertificatePage = () => {
  const { certificate_id: certificateId = '' } = useParams<{ certificate_id: string }>();
  const [lookup, setLookup] = useState<LookupState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    setLookup({ status: 'loading' });
    fetch(`/api/certificate?certificate_id=${encodeURIComponent(certificateId)}`, { signal: controller.signal })
      .then(async (response) => {
        if (response.status === 404) return setLookup({ status: 'missing' });
        if (!response.ok) throw new Error('Certificate service unavailable');
        const data = await response.json() as { certificate: Certificate };
        setLookup({ status: 'found', certificate: data.certificate });
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === 'AbortError') return;
        setLookup({ status: 'error' });
      });
    return () => controller.abort();
  }, [certificateId]);

  if (lookup.status === 'missing') return <NotFound />;

  return (
    <main className="min-h-[70vh] bg-[#F3EEE3] px-4 py-16 sm:px-6 sm:py-24">
      <SEO title="Verify Certificate | Smart Scale Tech" description="Verify a Smart Scale Tech course certificate." path={`/verify/${encodeURIComponent(certificateId)}`} />
      <div className="mx-auto max-w-3xl">
        <header className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#16845B]/10 text-[#16845B]"><BadgeCheck size={30} /></div>
          <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B94414]">Smart Scale Tech</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#111] sm:text-4xl">Certificate Verification</h1>
        </header>
        {lookup.status === 'loading' && <p role="status" className="mt-10 text-center text-[#57534E]">Verifying certificate…</p>}
        {lookup.status === 'error' && <p role="alert" className="mt-10 rounded-xl border border-[#D8D3C9] bg-white p-6 text-center text-[#57534E]">Certificate verification is temporarily unavailable. Please try again shortly.</p>}
        {lookup.status === 'found' && <section className="mt-10 overflow-hidden rounded-2xl border border-[#D8D3C9] bg-white shadow-sm">
          <div className="flex items-center gap-3 bg-[#16845B] px-6 py-5 text-white sm:px-8"><BadgeCheck size={25} /><div><p className="text-xs font-semibold uppercase tracking-wider text-white/80">Verified certificate</p><p className="font-bold">This certificate is authentic</p></div></div>
          <div className="p-6 sm:p-8">
            <div className="border-b border-[#D8D3C9] pb-6"><p className="text-sm text-[#57534E]">Awarded to</p><h2 className="mt-1 text-2xl font-extrabold text-[#111]">{lookup.certificate.student_name}</h2><p className="mt-2 font-mono text-sm text-[#57534E]">{lookup.certificate.certificate_id}</p></div>
            <div className="grid gap-6 py-6 sm:grid-cols-2">
              <div className="flex gap-3"><GraduationCap className="shrink-0 text-[#B94414]" /><div><p className="text-xs font-semibold uppercase tracking-wider text-[#6B6862]">Course</p><p className="mt-1 font-semibold text-[#111]">{lookup.certificate.course}</p></div></div>
              <div className="flex gap-3"><CalendarDays className="shrink-0 text-[#B94414]" /><div><p className="text-xs font-semibold uppercase tracking-wider text-[#6B6862]">Duration</p><p className="mt-1 font-semibold text-[#111]">{lookup.certificate.duration}</p></div></div>
              <div><p className="text-xs font-semibold uppercase tracking-wider text-[#6B6862]">Course dates</p><p className="mt-1 font-semibold text-[#111]">{displayDate(lookup.certificate.start_date)} – {displayDate(lookup.certificate.end_date)}</p></div>
              <div><p className="text-xs font-semibold uppercase tracking-wider text-[#6B6862]">Issue date</p><p className="mt-1 font-semibold text-[#111]">{displayDate(lookup.certificate.issue_date)}</p></div>
            </div>
            <p className="border-t border-[#D8D3C9] pt-5 text-sm leading-relaxed text-[#57534E]">This record was verified against the official Smart Scale Tech certificate register.</p>
          </div>
        </section>}
      </div>
    </main>
  );
};
