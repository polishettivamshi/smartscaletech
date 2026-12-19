import { Link } from 'react-router-dom';
import {
  FileSearch,
  Target,
  Linkedin,
  ShieldCheck,
  SlidersHorizontal,
  ArrowRight,
} from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

const TOOLS = [
  {
    title: 'ATS Resume Checker',
    tag: 'Free · Browser-Side',
    desc: 'Check standard resume headings, measurable bullets, and role-level keyword signals locally with no account required.',
    to: '/free-ats-resume-checker',
    cta: 'Check Resume',
    icon: FileSearch,
  },
  {
    title: 'Resume & JD Matcher',
    tag: 'Free · Keyword Audit',
    desc: 'Compare your resume against any live job description to spot missing technical skills and phrase gaps quickly.',
    to: '/free-ats-resume-checker',
    cta: 'Match Against JD',
    icon: Target,
  },
  {
    title: 'LinkedIn Headline Generator',
    tag: 'Free · 220-Char Ready',
    desc: 'Generate recruiter-searchable LinkedIn & Naukri headlines plus a structured About draft matched to your stack.',
    to: '/linkedin-headline-generator',
    cta: 'Generate Headlines',
    icon: Linkedin,
  },
  {
    title: 'Job Readiness Audit',
    tag: 'Free · 6 Checkpoints',
    desc: 'Score your overall resume, LinkedIn, GitHub, and interview readiness in one minute to find the biggest bottleneck.',
    to: '/job-readiness-audit',
    cta: 'Run Readiness Audit',
    icon: ShieldCheck,
  },
  {
    title: 'Custom Package Builder',
    tag: 'Free Estimator · 10–20% Off',
    desc: 'Pick individual Business Web or Career services with live add-ons and automatic multi-service bundle discounts.',
    to: '/custom-package-builder',
    cta: 'Build Custom Package',
    icon: SlidersHorizontal,
  },
];

export const FreeToolsSection = () => {
  return (
    <section id="free-tools" className="py-20 sm:py-24 bg-white border-b border-[#D8D3C9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive Studio Utilities"
          title="Test your profile before you book."
          highlight="Zero login required."
          description="Use our browser-based diagnostics and interactive bundle estimator first—then decide if you want hands-on studio execution."
          actionLabel="Explore all tools"
          actionTo="/tools"
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {TOOLS.map((tool) => (
            <Link
              key={tool.title}
              to={tool.to}
              className="group p-5 rounded-2xl bg-[#F3EEE3]/45 border border-[#D8D3C9] hover:bg-white hover:border-[#111111]/40 transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-10 w-10 rounded-xl bg-white border border-[#D8D3C9] text-[#111111] flex items-center justify-center group-hover:border-[#D9541E] group-hover:text-[#D9541E] transition-colors shrink-0">
                    <tool.icon size={18} />
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B94414] block mb-1">
                    {tool.tag}
                  </span>
                  <h3 className="text-base font-extrabold text-[#111111] group-hover:text-[#D9541E] transition-colors leading-snug">
                    {tool.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                    {tool.desc}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] group-hover:text-[#D9541E] group-hover:gap-2 transition-all pt-3 border-t border-[#D8D3C9]/80">
                {tool.cta} <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
