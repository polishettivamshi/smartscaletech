import { ArrowRight, GraduationCap, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { COURSE_CATALOG } from '../../data/courseCatalog';

const course = COURSE_CATALOG.find((item) => item.slug === 'python-development');
const DISMISS_KEY = 'sst:python-course-banner-dismissed';

export function CourseAnnouncement() {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === 'true';
    } catch {
      return false;
    }
  });

  if (!course || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, 'true');
    } catch {
      // Storage is optional for dismissal state.
    }
  };

  return (
    <div
      role="region"
      aria-label="Upcoming course announcement"
      className="bg-[#161616] text-white border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0 text-xs sm:text-[13px]">
          <GraduationCap size={16} className="text-[#F06B37] shrink-0" aria-hidden="true" />
          <p className="truncate sm:whitespace-normal text-white/90 leading-snug">
            <span className="font-bold text-white">Upcoming Batch:</span>{' '}
            {course.title} · {course.duration} live instructor-led program
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            to={`/courses/${course.slug}`}
            className="inline-flex items-center gap-1 rounded-lg bg-[#D9541E] hover:bg-[#B94414] px-3 py-1.5 text-[11px] sm:text-xs font-bold text-white transition-colors whitespace-nowrap"
          >
            <span>Explore Course</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss course announcement banner"
            className="p-1.5 rounded-lg text-white/65 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
