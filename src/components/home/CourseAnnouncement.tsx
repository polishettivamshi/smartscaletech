import { ArrowRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { COURSE_CATALOG } from '../../data/courseCatalog';

const course = COURSE_CATALOG.find((item) => item.slug === 'python-development');
const announcementKey = 'sst:python-course-announcement-seen';
let announcementShown = false;

export function CourseAnnouncement() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (announcementShown || window.location.hash) return;
    try {
      if (sessionStorage.getItem(announcementKey)) return;
    } catch {
      // The in-memory flag covers navigation when storage is unavailable.
    }

    const timer = window.setTimeout(() => {
      dialog.showModal();
      announcementShown = true;
      try {
        sessionStorage.setItem(announcementKey, 'true');
      } catch {
        // Storage is optional for the announcement.
      }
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
      className="m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-xl overflow-y-auto overscroll-contain rounded-2xl border border-[#D8D3C9] bg-white p-0 text-[#111] shadow-2xl backdrop:bg-black/60 sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] sm:max-w-[clamp(30rem,calc(150dvh-12rem),56rem)]"
    >
      <div>
        <div className="relative">
          {course.banner && <img {...course.banner} className="block h-auto w-full" />}
          <button
            type="button"
            aria-label="Close course announcement"
            onClick={() => dialogRef.current?.close()}
            className="absolute top-2 right-2 grid size-11 place-items-center rounded-full border border-black/10 bg-white text-[#57534E] shadow-sm hover:bg-[#F3EEE3]"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2 id="course-announcement-title" className="text-xl font-extrabold tracking-tight sm:text-2xl">{course.title}</h2>
            <p id="course-announcement-details" className="mt-1 text-sm leading-relaxed text-[#57534E]">
              Upcoming first batch · {course.duration} · {course.trainingMode}
            </p>
          <Link
            to={`/courses/${course.slug}`}
            onClick={() => dialogRef.current?.close()}
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#111] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B94414] sm:w-auto"
          >
            View course <ArrowRight size={16} aria-hidden="true" />
          </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}
