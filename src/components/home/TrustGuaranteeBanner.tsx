import {
  UserCheck,
  IndianRupee,
  ShieldCheck,
  FileText,
  Code2,
  KeyRound,
  RefreshCw,
  CreditCard,
  Headphones,
} from 'lucide-react';

interface TrustGuaranteeBannerProps {
  onOpenSamples?: () => void;
}

const TRUST_SIGNALS = [
  {
    icon: UserCheck,
    value: 'Direct Founder Work',
    label: 'Consult directly with Vamshi Polishetti with no account managers or outsourcing.',
  },
  {
    icon: IndianRupee,
    value: 'Transparent Pricing',
    label: 'Upfront round-figure INR rates with no hidden charges or recurring lock-ins.',
  },
  {
    icon: ShieldCheck,
    value: 'Confidential Handling',
    label: 'Your resume, project ideas, and inquiry details are never sold or shared.',
  },
  {
    icon: FileText,
    value: 'Editable Deliverables',
    label: 'Receive editable Word + PDF resume files ready for future role updates.',
  },
  {
    icon: Code2,
    value: 'Full Code Ownership',
    label: 'Clean React, TypeScript & backend repositories handed over completely.',
  },
  {
    icon: KeyRound,
    value: 'No Passwords Needed',
    label: 'We never ask for LinkedIn, Naukri, Indeed, or GitHub login credentials.',
  },
  {
    icon: RefreshCw,
    value: 'Defined Revision Policy',
    label: 'Iterative revision rounds included so every draft meets the agreed scope.',
  },
  {
    icon: CreditCard,
    value: 'Existing Secure UPI',
    label: 'Simple one-time milestone payments via standard UPI apps.',
  },
  {
    icon: Headphones,
    value: 'Post-Delivery Support',
    label: 'Walkthrough handover and 30-day support included on Business Web packages.',
  },
];

export const TrustGuaranteeBanner = ({ onOpenSamples }: TrustGuaranteeBannerProps = {}) => {
  return (
    <section
      aria-label="Verified Studio Standards"
      className="bg-[#F3EEE3] border-y border-[#D8D3C9] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8 sm:mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B94414] mb-2">
            Trust &amp; Service Assurance
          </p>
          <h2 className="text-section-display font-extrabold text-[#111111]">
            Direct, transparent, accountable.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Every commitment below reflects actual SmartScaleTech studio policy across career, web, and training engagements.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TRUST_SIGNALS.map((item) => (
            <div
              key={item.value}
              className="h-full rounded-2xl border border-[#D8D3C9] bg-white p-5 sm:p-6 flex items-start gap-3.5"
            >
              <div className="h-9 w-9 rounded-xl bg-[#F3EEE3] text-[#B94414] flex items-center justify-center shrink-0 mt-0.5">
                <item.icon size={17} aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="font-display text-sm sm:text-base font-extrabold text-[#111111]">
                  {item.value}
                </p>
                <p className="text-xs text-[#57534E] leading-relaxed">{item.label}</p>
              </div>
            </div>
          ))}
        </div>

        {onOpenSamples && (
          <div className="mt-6 rounded-2xl border border-[#D8D3C9] bg-white px-5 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <span className="text-[#57534E] leading-relaxed">
              Inspect sample deliverables or run our browser-based diagnostics before committing to any paid service.
            </span>
            <button
              type="button"
              onClick={onOpenSamples}
              className="font-bold text-[#111111] hover:text-[#B94414] underline underline-offset-4 cursor-pointer shrink-0"
            >
              Preview Deliverable Samples →
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
