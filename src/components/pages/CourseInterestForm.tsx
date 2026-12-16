import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';

export function CourseInterestForm({ title, slug }: { title: string; slug: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function registerInterest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending' || status === 'sent') return;

    const fields = new FormData(event.currentTarget);
    setStatus('sending');

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(fields.get('name') ?? '').trim(),
          phone: String(fields.get('phone') ?? '').trim(),
          service: `${title} first-batch interest`,
          sourcePage: `/courses/${slug}`,
          note: 'Please notify me when the first batch opens.',
        }),
      });
      const result = await response.json();
      setStatus(response.ok && result.success === true ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="first-batch-interest" aria-labelledby="first-batch-heading" className="mt-10 scroll-mt-28 rounded-2xl border border-[#D8D3C9] bg-white p-6 sm:p-8">
      <h2 id="first-batch-heading" className="text-2xl font-extrabold text-[#111]">Notify me when the first batch opens</h2>
      <p className="mt-2 text-sm text-[#57534E]">The start date is pending. Leave your name and phone number for a batch update.</p>
      {status === 'sent' ? (
        <p role="status" className="mt-4 font-semibold text-[#16845B]">Your interest has been registered. We’ll use the number you provided to share a first-batch update once the date is confirmed.</p>
      ) : (
        <form onSubmit={registerInterest} className="mt-5 max-w-xl space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold text-[#111]">
              Full name
              <input name="name" autoComplete="name" required maxLength={120} pattern=".*\S.*" className="min-h-11 w-full rounded-lg border border-[#D8D3C9] px-3 text-base" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-[#111]">
              WhatsApp or phone number
              <input name="phone" type="tel" autoComplete="tel" required maxLength={40} pattern="[+0-9 .\-]{7,40}" title="Enter 7 to 40 characters using digits, spaces, +, . or -" className="min-h-11 w-full rounded-lg border border-[#D8D3C9] px-3 text-base" />
            </label>
          </div>
          <p className="text-sm text-[#57534E]">See our <Link to="/privacy-policy" className="underline">privacy policy</Link> for how we handle your details.</p>
          <button type="submit" disabled={status === 'sending'} className="min-h-11 w-full rounded-xl bg-[#111] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B94414] disabled:opacity-60 sm:w-auto">
            {status === 'sending' ? 'Sending…' : 'Register interest'}
          </button>
          {status === 'error' && <p role="alert" className="text-sm font-semibold text-red-700">Your request could not be confirmed. Try again or <a href="#course-contact" className="underline">contact us directly</a>.</p>}
        </form>
      )}
    </section>
  );
}
