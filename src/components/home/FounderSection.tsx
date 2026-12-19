import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Linkedin, MapPin, MessageCircle } from 'lucide-react';
import { Button } from '../ui/Button';

const PRINCIPLES = [
  'Direct engineer-to-client scoping—no account-manager relays',
  'Practical stacks: React, TypeScript, Node.js, Python, FastAPI & PostgreSQL',
  'Honest, upfront INR pricing and editable source-file handover',
  'Remote collaboration across India from Hitech City, Hyderabad',
];

export const FounderSection = () => {
  const waUrl = `https://wa.me/919000859695?text=${encodeURIComponent(
    'Hello Vamshi, I would like to discuss a career or business requirement with SmartScaleTech.'
  )}`;

  return (
    <section id="founder" className="bg-[#F3EEE3] py-20 sm:py-24 border-b border-[#D8D3C9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#111111] bg-[#161616] text-white">
              <div className="aspect-[4/4] sm:aspect-[4/5] w-full overflow-hidden bg-[#1D1C1A]">
                <img
                  src="/assets/aistudio/Mobile_Background_img_Home_22174709.webp"
                  alt="Vamshi Polishetti, Founder of SmartScaleTech"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
                <div>
                  <h3 className="text-lg font-extrabold text-white">Vamshi Polishetti</h3>
                  <p className="mt-0.5 text-xs text-white/70">
                    Founder &amp; Principal Consultant · SmartScaleTech (SST)
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E87A4E]">
                  <MapPin size={13} /> Hitech City, Hyderabad
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B94414]">
                Founder-Led Execution
              </p>
              <h2 className="text-section-display font-extrabold text-[#111111]">
                Work directly with the founder.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#57534E]">
                SmartScaleTech is an independent digital engineering and career solutions studio
                built on straightforward execution. Whether you are launching a business website,
                automating workflows, or sharpening your technical career profile, your brief is
                reviewed and guided directly by the founder—not routed through outsourced template
                queues.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {PRINCIPLES.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 rounded-xl border border-[#D8D3C9] bg-white p-4 text-xs sm:text-sm font-medium leading-relaxed text-[#111111]"
                >
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#16845B]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href={waUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="primary" size="lg">
                  <MessageCircle size={16} /> Message the Founder
                </Button>
              </a>
              <Link to="/about">
                <Button variant="secondary" size="lg">
                  About the Studio <ArrowRight size={15} />
                </Button>
              </Link>
              <a
                href="https://www.linkedin.com/in/polishettivamshi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#111111] transition-colors hover:text-[#B94414]"
              >
                <Linkedin size={15} /> Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
