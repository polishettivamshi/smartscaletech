import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye } from 'lucide-react';

interface HeroProps {
  onOpenSamples?: () => void;
}

const HERO_POSTER_SRC = '/assets/hero-poster.webp';
const HERO_VIDEO_SRC = '/videos/hero-bg.mp4';

export const Hero = ({ onOpenSamples }: HeroProps = {}) => {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const videoAllowed = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    const updateVideo = () => setShowVideo(videoAllowed.matches);
    const timer = window.setTimeout(updateVideo, 800);
    videoAllowed.addEventListener('change', updateVideo);
    return () => {
      window.clearTimeout(timer);
      videoAllowed.removeEventListener('change', updateVideo);
    };
  }, []);

  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden bg-[#F3EEE3] py-10 sm:min-h-[calc(100svh-5rem)] sm:py-14 lg:py-20">
      <img
        src={HERO_POSTER_SRC}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="absolute inset-0 -z-30 h-full w-full object-cover"
      />
      {showVideo && (
        <video
          src={HERO_VIDEO_SRC}
          poster={HERO_POSTER_SRC}
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          onError={() => setShowVideo(false)}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#F3EEE3]/25" />
      <div className="relative mx-0 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-5 rounded-3xl border border-white/50 bg-white/45 p-4 shadow-xl backdrop-blur-sm sm:p-6 lg:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#57534E]">
            Independent Digital Studio · Hitech City, Hyderabad
          </p>

          <h1 className="text-hero-display font-extrabold text-[#111111]">
            <span className="block">We build digital experiences.</span>
            <span className="block text-[#B94414] mt-1">That move you.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-xl">
            Smart Scale Tech (SST) partners with businesses and professionals across India to design conversion-focused websites, web apps, AI workflows, ATS-ready resumes, and recruiter-searchable LinkedIn profiles.
          </p>

          {/* Primary & Secondary Editorial Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link to="/request-service" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#111] px-5 font-semibold text-white hover:bg-[#B94414]">
              Start a project <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <nav aria-label="Explore SmartScaleTech" className="flex flex-wrap gap-2">
            {[
              ['Business Services', '/services?track=business'],
              ['Career Services', '/services?track=career'],
              ['Courses', '/courses'],
            ].map(([label, to]) => (
              <Link key={to} to={to} className="inline-flex min-h-11 items-center rounded-xl border border-[#D8D3C9] bg-white px-3 text-sm font-semibold text-[#111] hover:border-[#B94414] hover:text-[#B94414]">
                {label}
              </Link>
            ))}
          </nav>

          {/* Subtle Functional Tool & Sample Links */}
          <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#57534E]">
            <Link
              to="/free-ats-resume-checker"
              className="text-[#111111] hover:text-[#B94414] underline underline-offset-4 transition-colors"
            >
              Run Free ATS Resume Check →
            </Link>
            {onOpenSamples && (
              <button
                type="button"
                onClick={onOpenSamples}
                className="inline-flex items-center gap-1.5 text-[#57534E] hover:text-[#111111] cursor-pointer transition-colors"
              >
                <Eye size={14} />
                <span>Inspect Real Work Samples</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
