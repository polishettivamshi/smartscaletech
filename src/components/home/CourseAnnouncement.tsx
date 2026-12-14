import { ArrowRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { COURSE_CATALOG } from '../../data/courseCatalog';

const course = COURSE_CATALOG.find((item) => item.slug === 'python-development');

export function CourseAnnouncement() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const timer = window.setTimeout(() => {
      dialog.showModal();
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        dialog.animate(
          [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 220, easing: 'ease-out' },
        );
      }
    }, 1000);

    return () => {
      window.clearTimeout(timer);
      dialog.close();
    };
  }, []);

  if (!course) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="course-announcement-title"
      aria-describedby="course-announcement-details"
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto overscroll-contain rounded-2xl border border-[#D8D3C9] bg-white p-0 text-[#111] shadow-2xl backdrop:bg-black/60"
    >
      <div className="p-5 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#B94414]">New course</p>
          <button
            type="button"
            aria-label="Close course announcement"
            onClick={() => dialogRef.current?.close()}
            className="grid min-h-11 min-w-11 place-items-center rounded-full text-[#57534E] hover:bg-[#F3EEE3]"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <h2 id="course-announcement-title" className="mt-1 text-2xl font-extrabold sm:text-3xl tracking-tight">{course.title}</h2>
        <p id="course-announcement-details" className="mt-3 text-sm leading-relaxed text-[#57534E]">
          {course.duration} · {course.trainingMode}
        </p>
        <Link
          to={`/courses/${course.slug}`}
          onClick={() => dialogRef.current?.close()}
          className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 sm:w-auto rounded-xl bg-[#111] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B94414]"
        >
          View course <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </dialog>
  );
}
