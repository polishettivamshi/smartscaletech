import { ArrowLeft, ArrowRight, Check, Clock3, Download, Mail, Users } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { COURSE_CATALOG } from '../../data/courseCatalog';
import { FOUNDER_EMAIL } from '../../lib/leads';
import { SEO } from '../../lib/seo';
import { CourseInterestForm } from './CourseInterestForm';
import { NotFound } from '../layout/NotFound';

export const CourseDetailPage = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const course = COURSE_CATALOG.find((item) => item.slug === slug);

  if (!course) return <NotFound />;

  const gmailParams = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: FOUNDER_EMAIL,
    su: `Course enquiry: ${course.title}`,
    body: `Hi, I?m interested in the ${course.title} course.`,
  });

  return (
    <main className="bg-[#F3EEE3] px-4 py-14 sm:px-6 sm:py-20">
      <SEO title={`${course.title} | Smart Scale Tech`} description={course.summary} path={`/courses/${course.slug}`} />
      <div className="mx-auto max-w-6xl">
        <Link to="/courses" className="inline-flex items-center gap-2 text-sm font-semibold text-[#57534E] hover:text-[#B94414]"><ArrowLeft size={16} />All courses</Link>

        <header className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="max-w-4xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B94414]">Smart Scale Tech · Python Training</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#111] sm:text-5xl">{course.title}</h1>
            <p className="mt-3 text-xl font-semibold text-[#57534E]">{course.subtitle}</p>
            <p className="mt-5 max-w-3xl leading-relaxed text-[#57534E]">{course.overview}</p>
            <section aria-label="Program details" className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ['Duration', course.duration],
                ['Curriculum', `${course.weeks} weeks`],
                ['Planned training', `${course.trainingHours} hours`],
                ['Format', course.trainingMode],
              ].map(([label, value]) => <div key={label} className="rounded-xl border border-[#D8D3C9] bg-white p-4"><p className="text-xs font-bold uppercase tracking-wider text-[#6B6862]">{label}</p><p className="mt-1 font-semibold text-[#111]">{value}</p></div>)}
            </section>
          </div>
          <aside className="rounded-2xl border border-[#D8D3C9] bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#57534E]">Current program fee</p>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1"><span className="text-3xl font-extrabold text-[#111]">{course.fee}</span><span className="text-sm text-[#6B6862] line-through">{course.marketFee}</span></div>
            <p className="mt-1 text-sm font-bold text-[#16845B]">{course.discount}</p>
            <p className="mt-4 flex items-center gap-2 border-t border-[#D8D3C9] pt-4 text-sm text-[#57534E]"><Users size={16} className="text-[#B94414]" />Batch size: {course.batchSize}</p>
            <a href="https://wa.me/919000859695?text=Hi%2C%20I%E2%80%99m%20interested%20in%20the%20Python%20Backend%20Development%20course." target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#111] px-4 py-3 text-sm font-semibold text-white hover:bg-[#B94414]">Enquire about this course <ArrowRight size={16} /></a>
            <p className="mt-4 text-sm font-semibold text-[#57534E]">First batch start date pending</p>
            <a href="#first-batch-interest" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-[#B94414] underline">
              Notify me when the first batch opens
            </a>
            {course.brochureUrl && (
              <a href={course.brochureUrl} download className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#D8D3C9] px-4 py-3 text-sm font-semibold text-[#111] hover:border-[#B94414] hover:text-[#B94414]">
                <Download size={16} aria-hidden="true" /> Download brochure (PDF)
              </a>
            )}
          </aside>
        </header>

        <div className="mt-5 rounded-xl border border-[#D8D3C9] bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#B94414]">Training schedule</p>
          <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{course.schedule} The plan includes 60 training days at three instructional hours per day; timing may vary for holidays or schedule adjustments.</p>
        </div>

        <section aria-labelledby="instructor-heading" className="mt-10 rounded-2xl border border-[#D8D3C9] bg-white p-6 sm:p-8">
          <h2 id="instructor-heading" className="text-2xl font-extrabold text-[#111]">Meet your instructor</h2>
          <p className="mt-3 font-semibold text-[#111]">Vamshi Polishetti</p>
          <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
            Vamshi is a backend engineer who builds production REST APIs and workflow automation with Python and FastAPI. His work includes relational database design with SQLAlchemy, schema migrations with Alembic, and third-party API integrations.
          </p>
          <a href="https://polishettivamshi.github.io/Portfolio/" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#B94414] underline">View Vamshi Polishetti's portfolio</a>
        </section>

        <section className="mt-16" aria-labelledby="curriculum-heading">
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B94414]">12-week curriculum</p>
            <h2 id="curriculum-heading" className="mt-2 text-3xl font-extrabold text-[#111]">From Python fundamentals to backend development</h2>
            <p className="mt-3 leading-relaxed text-[#57534E]">Each month combines guided instruction, practice and project work.</p>
          </div>
          <div className="mt-7 space-y-6">
            {course.months.map((month, index) => (
              <section key={month.title} className="rounded-2xl border border-[#D8D3C9] bg-white p-6 sm:p-8">
                <div className="flex flex-col gap-2 border-b border-[#D8D3C9] pb-5 sm:flex-row sm:items-baseline sm:justify-between">
                  <div><p className="text-xs font-bold uppercase tracking-wider text-[#B94414]">Month {index + 1}</p><h3 className="mt-1 text-xl font-extrabold text-[#111]">{month.title.split(': ').slice(1).join(': ')}</h3></div>
                  <p className="max-w-2xl text-sm leading-relaxed text-[#57534E]">{month.outcome}</p>
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {month.weeks.map((week) => (
                    <article key={week.title} className="rounded-xl bg-[#F8F5EF] p-5">
                      <h4 className="font-bold text-[#111]">{week.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{week.focus}</p>
                      <p className="mt-3 border-t border-[#D8D3C9] pt-3 text-sm leading-relaxed"><span className="font-semibold text-[#B94414]">Practical work: </span><span className="text-[#57534E]">{week.activity}</span></p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="projects-heading">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B94414]">Build and collaborate</p>
          <h2 id="projects-heading" className="mt-2 text-3xl font-extrabold text-[#111]">Guided projects</h2>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {course.projects.map((project) => <article key={project.title} className="rounded-2xl border border-[#D8D3C9] bg-white p-6 sm:p-7"><h3 className="text-xl font-bold text-[#111]">{project.title}</h3><p className="mt-3 text-sm leading-relaxed text-[#57534E]">{project.description}</p><p className="mt-4 border-t border-[#D8D3C9] pt-4 text-xs font-semibold text-[#B94414]">{project.stack}</p></article>)}
          </div>
        </section>

        <section className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-[#161616] p-7 text-white sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E98A61]">What you will learn</p>
            <h2 className="mt-2 text-2xl font-extrabold">Learning outcomes</h2>
            <ul className="mt-5 space-y-3">{course.learningOutcomes.map((item) => <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-white/80"><Check size={17} className="mt-0.5 shrink-0 text-[#E98A61]" />{item}</li>)}</ul>
          </div>
          <div className="rounded-2xl border border-[#D8D3C9] bg-white p-7 sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B94414]">Who this course is for</p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#111]">Audience and prerequisites</h2>
            <ul className="mt-5 space-y-2.5">{course.audience.map((item) => <li key={item} className="flex gap-2.5 text-sm text-[#57534E]"><Check size={16} className="mt-0.5 shrink-0 text-[#16845B]" />{item}</li>)}</ul>
            <h3 className="mt-6 border-t border-[#D8D3C9] pt-5 font-bold text-[#111]">Before you start</h3>
            <ul className="mt-3 space-y-2.5">{course.prerequisites.map((item) => <li key={item} className="flex gap-2.5 text-sm text-[#57534E]"><Check size={16} className="mt-0.5 shrink-0 text-[#16845B]" />{item}</li>)}</ul>
          </div>
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-[#D8D3C9] bg-white p-6">
            <h2 className="text-xl font-bold text-[#111]">Training includes</h2>
            <ul className="mt-4 space-y-3">{course.included.map((item) => <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[#57534E]"><Check size={17} className="mt-0.5 shrink-0 text-[#16845B]" />{item}</li>)}</ul>
          </article>
          <article className="rounded-2xl border border-[#D8D3C9] bg-white p-6">
            <h2 className="text-xl font-bold text-[#111]">Certificate eligibility</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">The official course completion certificate is issued to students who successfully complete the program and meet all requirements:</p>
            <ul className="mt-4 space-y-2">{course.certificateRequirements.map((item) => <li key={item} className="flex gap-2.5 text-sm text-[#57534E]"><Check size={16} className="mt-0.5 shrink-0 text-[#16845B]" />{item}</li>)}</ul>
          </article>
        </section>

        <aside className="mt-8 rounded-2xl border border-[#D8D3C9] bg-[#EAE3D5] p-6 text-sm leading-relaxed text-[#57534E]">
          <h2 className="font-bold text-[#111]">Program scope</h2>
          <p className="mt-2">{course.scopeNote}</p>
          <p className="mt-2"><strong>Note:</strong> {course.careerNote}</p>
        </aside>

        <section aria-labelledby="course-faq-heading" className="mt-10 rounded-2xl border border-[#D8D3C9] bg-white p-6 sm:p-8">
          <h2 id="course-faq-heading" className="text-2xl font-extrabold text-[#111]">Course FAQ</h2>
          {[
            ['When does the first batch start?', 'The start date is pending. Register your interest below for a batch update.'],
            ['What is the class schedule?', course.schedule],
            ['What is the fee and batch size?', `The current program fee is ${course.fee}. The planned batch size is ${course.batchSize}.`],
            ['How do I qualify for a certificate?', 'Complete the program and meet the requirements listed in the certificate eligibility section above.'],
            ['Does the course guarantee placement?', course.careerNote],
          ].map(([question, answer]) => (
            <details key={question} className="mt-3 border-t border-[#D8D3C9]">
              <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-[#111]">{question}</summary>
              <p className="pb-3 text-sm leading-relaxed text-[#57534E]">{answer}</p>
            </details>
          ))}
        </section>

        <CourseInterestForm title={course.title} slug={course.slug} />

        <section id="course-contact" className="mt-10 rounded-2xl bg-[#161616] p-5 text-white sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E98A61]">Questions or enrollment</p><h2 className="mt-2 text-2xl font-extrabold">Talk with SmartScaleTech about the course</h2><p className="mt-2 text-sm text-white/75">{course.trainingMode} · {course.duration}</p></div>
          <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap lg:mt-0 lg:shrink-0">
            <a href="https://wa.me/919000859695?text=Hi%2C%20I%E2%80%99m%20interested%20in%20the%20Python%20Backend%20Development%20course." target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#D9541E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B94414]">Ask about this course <ArrowRight size={16} /></a>
            <a
              href={`https://mail.google.com/mail/?${gmailParams}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Mail size={16} aria-hidden="true" /> Email via Gmail
            </a>
          </div>
        </section>

        <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-[#6B6862]"><Clock3 size={14} className="mt-0.5 shrink-0" />Planned training hours and schedule may vary due to holidays or schedule adjustments.</p>
      </div>
    </main>
  );
};
