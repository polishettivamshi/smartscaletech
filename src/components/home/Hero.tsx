import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onOpenSamples?: () => void;
}

const HERO_POSTER_SRC = '/assets/hero-poster.webp';
const HERO_VIDEO_SRC = '/videos/hero-bg.mp4';

export const Hero = ({ onOpenSamples }: HeroProps = {}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [allowVideo, setAllowVideo] = useState(true);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      if (reducedMotion.matches) {
        setAllowVideo(false);
      } else {
        setAllowVideo(true);
      }
    };
    syncPreference();
    reducedMotion.addEventListener('change', syncPreference);
    return () => {
      reducedMotion.removeEventListener('change', syncPreference);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!allowVideo || !video) return;

    video.defaultMuted = true;
    video.muted = true;
    if (video.readyState >= 2) {
      setVideoReady(true);
    }
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser prevented autoplay; poster remains visible underneath
      });
    }
  }, [allowVideo]);

  return (
    <section className="relative isolate flex min-h-[calc(100svh-7rem)] items-center overflow-hidden bg-[#F3EEE3] py-12 sm:py-16 lg:py-22">
      <img
        src={HERO_POSTER_SRC}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
      />
      {allowVideo && (
        <video
          ref={videoRef}
          poster={HERO_POSTER_SRC}
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onLoadedData={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => setAllowVideo(false)}
          className={`pointer-events-none absolute inset-0 z-10 h-full w-full object-cover object-center transition-opacity duration-700 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={HERO_VIDEO_SRC} type="video/mp4" onError={() => setAllowVideo(false)} />
        </video>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-[#F3EEE3]/85 via-[#F3EEE3]/45 to-[#F3EEE3]/15"
      />

      <div className="relative z-30 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-5 rounded-3xl border border-[#D8D3C9]/90 bg-[#F3EEE3]/85 p-5 shadow-lg backdrop-blur-md sm:p-8 lg:p-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B94414]">
            Independent Digital Studio · Hitech City, Hyderabad
          </p>

          <h1 className="text-hero-display font-extrabold text-[#111111]">
            <span className="block">Build Your Career.</span>
            <span className="block text-[#B94414] mt-1">Grow Your Business.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-xl">
            Founder-led digital engineering, professional career branding and practical AI automation
            for businesses, professionals and students across India.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <Link
              to="/job-readiness-audit"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#D9541E] hover:bg-[#B94414] px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              <ShieldCheck size={16} aria-hidden="true" />
              <span>Get a Free Career Audit</span>
            </Link>
            <Link
              to="/request-service?service=web-development"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#111111] hover:bg-[#2A2927] px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              <span>Discuss Your Business Project</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {/* Secondary Track Navigation */}
          <nav aria-label="Explore SmartScaleTech" className="flex flex-wrap gap-2 pt-1">
            {[
              ['Explore Services', '/services'],
              ['View Our Work', '/work'],
              ['Explore Courses', '/courses'],
            ].map(([label, to]) => (
              <Link
                key={to}
                to={to}
                className="inline-flex min-h-10 items-center rounded-xl border border-[#D8D3C9] bg-white px-3.5 text-xs sm:text-sm font-semibold text-[#111111] hover:border-[#B94414] hover:text-[#B94414] transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Quick Free Tools & Samples Links */}
          <div className="pt-3 border-t border-[#D8D3C9]/80 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#57534E]">
            <Link
              to="/free-ats-resume-checker"
              className="text-[#111111] hover:text-[#B94414] underline underline-offset-4 transition-colors"
            >
              Free ATS Resume &amp; JD Checker →
            </Link>
            <Link
              to="/custom-package-builder"
              className="text-[#57534E] hover:text-[#111111] transition-colors"
            >
              Custom Package Builder
            </Link>
            {onOpenSamples && (
              <button
                type="button"
                onClick={onOpenSamples}
                className="inline-flex items-center gap-1.5 text-[#57534E] hover:text-[#111111] cursor-pointer transition-colors"
              >
                <Eye size={14} aria-hidden="true" />
                <span>Inspect Work Samples</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
