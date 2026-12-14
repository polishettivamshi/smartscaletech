import { ArrowRight, Clock3, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COURSE_CATALOG } from '../../data/courseCatalog';
import { SEO } from '../../lib/seo';

export const CoursesPage = () => (
  <main className="bg-[#F3EEE3] px-4 py-16 sm:px-6 sm:py-24">
    <SEO title="Courses | Smart Scale Tech" description="Explore practical technology courses from Smart Scale Tech." path="/courses" />
    <div className="mx-auto max-w-6xl">
      <header className="max-w-3xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B94414]">Smart Scale Tech Learning</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#111] sm:text-5xl">Courses</h1>
        <p className="mt-5 text-lg leading-relaxed text-[#57534E]">Explore our instructor-led technology courses and practical learning paths.</p>
      </header>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {COURSE_CATALOG.map((course) => (
          <article key={course.slug} className="flex flex-col rounded-2xl border border-[#D8D3C9] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3EEE3] text-[#B94414]"><GraduationCap size={24} /></div>
            <h2 className="mt-5 text-2xl font-bold text-[#111]">{course.title}</h2>
            <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#57534E]"><Clock3 size={16} className="text-[#B94414]" />{course.duration}</p>
            <p className="mt-4 flex-1 leading-relaxed text-[#57534E]">{course.summary}</p>
            <Link to={`/courses/${course.slug}`} className="mt-6 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-[#B94414] hover:underline">
              View course details <ArrowRight size={16} />
            </Link>
          </article>
        ))}
      </div>
    </div>
  </main>
);
