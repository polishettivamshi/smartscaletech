import { Link } from 'react-router-dom';
import {
  FileText,
  Linkedin,
  Globe,
  Bot,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

const CONSULTATIONS = [
  {
    title: 'Free Initial Resume Review',
    audience: 'Career Seekers',
    desc: 'Quick diagnostic feedback on ATS readability, section layout, and keyword alignment before you decide on a rewrite.',
    primaryLabel: 'Run Free ATS Check',
    primaryTo: '/free-ats-resume-checker',
    whatsappText:
      'Hello SmartScaleTech, I would like to request a free initial resume review.',
    icon: FileText,
  },
  {
    title: 'Free LinkedIn Profile Audit',
    audience: 'Professionals',
    desc: 'High-level pointers on headline clarity, recruiter searchability, and summary positioning tailored to your target role.',
    primaryLabel: 'Try Headline Generator',
    primaryTo: '/linkedin-headline-generator',
    whatsappText:
      'Hello SmartScaleTech, I would like to request a free initial LinkedIn profile audit.',
    icon: Linkedin,
  },
  {
    title: 'Free Business Website Consultation',
    audience: 'Businesses & Startups',
    desc: 'Clarify page scope, recommended stack, mobile layout priorities, and transparent INR budget before development begins.',
    primaryLabel: 'Share Project Brief',
    primaryTo: '/request-service?service=web-development',
    whatsappText:
      'Hello SmartScaleTech, I would like to book a free initial website consultation for my business.',
    icon: Globe,
  },
  {
    title: 'Free AI Automation Consultation',
    audience: 'Founders & Teams',
    desc: 'Identify practical workflows where assistants, API integrations, or process automation reduce manual effort.',
    primaryLabel: 'Discuss AI Scope',
    primaryTo: '/request-service?service=ai-integration',
    whatsappText:
      'Hello SmartScaleTech, I would like to book a free initial AI automation consultation.',
    icon: Bot,
  },
];

export const FreeConsultationSection = () => {
  return (
    <section id="free-consultation" className="bg-white py-20 sm:py-24 border-b border-[#D8D3C9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Free Initial Guidance"
          title="Get clear direction before"
          highlight="you commit to a project."
          description="Request a no-obligation initial review or scoping call directly with the studio. Know what needs fixing and what it will cost—upfront."
          actionLabel="Request consultation"
          actionTo="/request-service"
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {CONSULTATIONS.map((item) => {
            const waUrl = `https://wa.me/919000859695?text=${encodeURIComponent(item.whatsappText)}`;
            return (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-[#D8D3C9] bg-[#F3EEE3]/40 p-6 transition-colors hover:border-[#111111]/40 hover:bg-white"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D8D3C9] bg-white text-[#111111]">
                      <item.icon size={18} />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#B94414]">
                      {item.audience}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-extrabold leading-snug text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#57534E]">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#D8D3C9]/80 pt-4">
                  <Link
                    to={item.primaryTo}
                    className="inline-flex w-full items-center justify-between text-xs font-bold text-[#111111] transition-colors hover:text-[#B94414]"
                  >
                    <span>{item.primaryLabel}</span>
                    <ArrowRight size={14} />
                  </Link>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center gap-1.5 text-xs font-semibold text-[#57534E] transition-colors hover:text-[#16845B]"
                  >
                    <MessageCircle size={13} />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-[#D8D3C9] bg-[#F3EEE3]/55 px-5 py-3.5 text-xs leading-relaxed text-[#57534E]">
          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#16845B]" />
          <p>
            <strong className="text-[#111111]">What is free vs. paid:</strong> Initial consultations
            include high-level feedback, structural pointers, and scope estimation. Full resume
            rewrites, profile makeovers, UI/UX design, website engineering, and automation builds
            are delivered as scoped paid engagements.
          </p>
        </div>
      </div>
    </section>
  );
};
