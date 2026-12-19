import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

const RESOURCE_TOPICS = [
  {
    category: 'Career Growth',
    title: '60-Second Job Readiness Checklist',
    summary:
      'Audit resume structure, quantified impact, LinkedIn keywords, portal completeness, GitHub proof, and interview prep in one sitting.',
    to: '/job-readiness-audit',
    cta: 'Open Checklist',
  },
  {
    category: 'Resume Writing',
    title: 'ATS Keyword & Formatting Guide',
    summary:
      'Single-column headings, measurable action bullets, and role-to-JD alignment that parse cleanly across Workday, Taleo, and Naukri.',
    to: '/free-ats-resume-checker',
    cta: 'Test Your Resume',
  },
  {
    category: 'LinkedIn Optimization',
    title: 'Recruiter-Friendly Headline Formulas',
    summary:
      'Structure your 220-character headline with target role, primary stack, and domain context instead of generic filler.',
    to: '/linkedin-headline-generator',
    cta: 'Build Headlines',
  },
  {
    category: 'Python Development',
    title: 'Backend Engineering Roadmap',
    summary:
      'Learn structured Python, REST APIs, database integration, and deployment workflows inside our dedicated course track.',
    to: '/courses/python-development',
    cta: 'View Course Syllabus',
  },
  {
    category: 'Artificial Intelligence',
    title: 'Practical AI Workflow Integration',
    summary:
      'Where knowledge assistants, document helpers, and guarded API workflows create measurable business value without hype.',
    to: '/services/ai-integration',
    cta: 'Explore AI Services',
  },
  {
    category: 'Business Automation',
    title: 'API & Process Automation Basics',
    summary:
      'Connect forms, notifications, and internal data flows cleanly using well-typed endpoints and maintainable backend architecture.',
    to: '/services/api-development',
    cta: 'See API Development',
  },
  {
    category: 'Website Development',
    title: 'Launch-Ready Business Web Essentials',
    summary:
      'Fast React/TypeScript performance, mobile responsiveness, SEO metadata, and clear inquiry conversion paths from day one.',
    to: '/services/web-development',
    cta: 'Explore Web Development',
  },
];

export const ResourcesSection = () => {
  return (
    <section id="resources" className="bg-white py-20 sm:py-24 border-b border-[#D8D3C9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Learning & Resources"
          title="Practical guides across"
          highlight="careers and engineering."
          description="Focused tools, syllabi, and reference pathways covering the exact areas SmartScaleTech works on—no gated PDFs or filler blog posts."
          actionLabel="View all tools"
          actionTo="/tools"
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {RESOURCE_TOPICS.map((topic) => (
            <Link
              key={topic.title}
              to={topic.to}
              className="group flex flex-col justify-between rounded-2xl border border-[#D8D3C9] bg-[#F3EEE3]/35 p-6 transition-colors hover:border-[#111111]/40 hover:bg-white"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B94414]">
                  {topic.category}
                </p>
                <h3 className="mt-2 text-base font-extrabold text-[#111111] transition-colors group-hover:text-[#B94414]">
                  {topic.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#57534E]">
                  {topic.summary}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 border-t border-[#D8D3C9]/80 pt-3.5 text-xs font-bold text-[#111111] transition-all group-hover:gap-2 group-hover:text-[#B94414]">
                {topic.cta} <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
