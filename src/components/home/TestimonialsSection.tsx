import { Quote } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  service: string;
  quote: string;
}

/**
 * Intentionally empty until verified, client-approved testimonials are supplied
 * by the SmartScaleTech founder. Never populate with fabricated reviews.
 */
export const APPROVED_TESTIMONIALS: Testimonial[] = [];

export const TestimonialsSection = () => {
  if (APPROVED_TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" className="bg-white py-20 sm:py-24 border-b border-[#D8D3C9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Feedback"
          title="Notes from people we have"
          highlight="worked with."
          description="Verified feedback shared with permission after project delivery."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {APPROVED_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#D8D3C9] bg-[#F3EEE3]/40 p-6 sm:p-7"
            >
              <div>
                <Quote size={20} className="text-[#D9541E] mb-4" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-[#111111]">{item.quote}</p>
              </div>
              <footer className="mt-6 border-t border-[#D8D3C9] pt-4">
                <p className="text-sm font-extrabold text-[#111111]">{item.name}</p>
                <p className="text-xs text-[#57534E]">
                  {item.role} · {item.service}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
