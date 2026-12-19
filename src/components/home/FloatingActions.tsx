import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export const FloatingActions = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <aside
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-3 z-40 flex items-center gap-2 sm:bottom-16 sm:right-6"
      aria-label="Floating actions"
    >
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="h-10 w-10 rounded-xl bg-white border border-[#D8D3C9] text-[#111111] flex items-center justify-center shadow-md transition-colors hover:border-[#111111] hover:text-[#D9541E] cursor-pointer"
          title="Back to top"
          aria-label="Scroll back to top"
        >
          <ArrowUp size={16} />
        </button>
      )}

      <a
        href="https://wa.me/919000859695?text=Hello%20SmartScaleTech%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-glow grid size-12 place-items-center rounded-full bg-[#128553] text-white transition-colors hover:bg-[#0E7046]"
        title="Chat on WhatsApp (+91 90008 59695)"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.064 2.876 1.213 3.075c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12 21.75a9.77 9.77 0 0 1-4.98-1.36l-.36-.214-3.7.97.988-3.604-.234-.37A9.73 9.73 0 0 1 2.25 12c0-5.377 4.375-9.75 9.753-9.75a9.69 9.69 0 0 1 6.895 2.858A9.69 9.69 0 0 1 21.75 12c0 5.377-4.374 9.75-9.75 9.75M20.3 3.7A11.65 11.65 0 0 0 12 .25C5.52.25.25 5.52.25 12c0 2.07.54 4.09 1.565 5.87L.15 23.95l6.22-1.632A11.73 11.73 0 0 0 12 23.75c6.48 0 11.75-5.27 11.75-11.75A11.67 11.67 0 0 0 20.3 3.7" />
        </svg>
      </a>
    </aside>
  );
};
