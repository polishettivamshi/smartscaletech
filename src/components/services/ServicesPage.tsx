import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Eye, MessageCircle, CheckCircle2, Clock, GraduationCap } from 'lucide-react';
import {
  ALL_STRUCTURED_SERVICES,
  BUSINESS_SERVICES_LIST,
  CAREER_SERVICES_LIST,
  StructuredServiceEntry,
} from '../../data/serviceCatalog';
import { SERVICE_CATALOG } from '../../data/bundleCatalog';
import { COURSE_CATALOG } from '../../data/courseCatalog';
import { SEO, SITE_URL } from '../../lib/seo';
import { Dialog } from '../ui/Dialog';
import { Button } from '../ui/Button';
import { OfferPrice } from '../ui/OfferPrice';
import { Breadcrumb } from '../ui/Breadcrumb';

const CAREER_CORE_SERVICES = CAREER_SERVICES_LIST.filter((s) => s.slug !== 'final-year-projects');
const EDUCATION_SERVICES = CAREER_SERVICES_LIST.filter((s) => s.slug === 'final-year-projects');
const ALL_SERVICES_ORDERED = [...CAREER_CORE_SERVICES, ...BUSINESS_SERVICES_LIST];

const buildWhatsAppUrl = (service: StructuredServiceEntry) => {
  let msg = `Hello SmartScaleTech, I'm interested in your ${service.name} service. Could you please share more details?`;
  if (service.slug === 'resume-writing') {
    msg = "Hello SmartScaleTech, I'm interested in your ATS Resume Writing service. Could you please share more details?";
  } else if (service.slug === 'linkedin-optimization') {
    msg = 'Hello SmartScaleTech, I would like to improve my LinkedIn profile. Please share the available service details.';
  } else if (service.slug === 'web-development') {
    msg = 'Hello SmartScaleTech, I would like to discuss a website development project for my business.';
  }
  return `https://wa.me/919000859695?text=${encodeURIComponent(msg)}`;
};

export const ServicesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const track = searchParams.get('track');
  const activeTrack =
    track === 'career' || track === 'business' || track === 'education' ? track : 'all';
  const [previewService, setPreviewService] = useState<StructuredServiceEntry | null>(null);

  const items =
    activeTrack === 'all'
      ? ALL_SERVICES_ORDERED
      : activeTrack === 'business'
        ? BUSINESS_SERVICES_LIST
        : activeTrack === 'education'
          ? EDUCATION_SERVICES
          : CAREER_CORE_SERVICES;

  const showCourses = activeTrack === 'education';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: items.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: service.name,
        url: `${SITE_URL}${service.canonicalPath}`,
      })),
    },
  ];

  return (
    <main className="bg-[#F3EEE3] text-[#111111] min-h-screen">
      <SEO
        title="Services | Smart Scale Tech (SST) Hyderabad"
        description="Full-stack web development, AI integration, UI/UX design, ATS resumes, LinkedIn optimization, final year projects, and Python training by SmartScaleTech in Hitech City, Hyderabad."
        path="/services"
        keywords="smartscaletech services, smart scale tech services hyderabad, web development hyderabad, ats resume writing hyderabad, linkedin optimization hyderabad, final year projects hyderabad, ui ux design hyderabad"
        jsonLd={jsonLd}
      />

      <section className="bg-[#F3EEE3] pt-14 pb-20 sm:pt-18 sm:pb-28 border-b border-[#D8D3C9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services' },
            ]}
            className="mb-8"
          />

          <div className="lg:flex-row lg:items-end lg:justify-between gap-8 flex flex-col">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B94414] mb-3">
                Services Overview
              </p>
              <h1 className="text-section-display font-extrabold text-[#111111] mb-1">
                Career Solutions, Business Engineering{' '}
                <span className="text-[#B94414]">&amp; Education.</span>
              </h1>
              <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#57534E]">
                Browse all {Object.keys(ALL_STRUCTURED_SERVICES).length} studio services plus live
                courses—organized by audience with clear deliverables and upfront INR pricing.
              </p>
            </div>

            <div
              role="group"
              aria-label="Service tracks"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white border border-[#D8D3C9] self-start lg:self-auto shrink-0"
            >
              {[
                { id: 'all' as const, label: `All (${ALL_SERVICES_ORDERED.length})` },
                { id: 'career' as const, label: `Career Solutions (${CAREER_CORE_SERVICES.length})` },
                { id: 'business' as const, label: `Business Solutions (${BUSINESS_SERVICES_LIST.length})` },
                { id: 'education' as const, label: `Education (${EDUCATION_SERVICES.length + COURSE_CATALOG.length})` },
              ].map((tab) => {
                const selected = activeTrack === tab.id;
                return (
                  <button
                    key={tab.id}
                    aria-pressed={selected}
                    type="button"
                    onClick={() =>
                      setSearchParams(tab.id === 'all' ? {} : { track: tab.id }, {
                        preventScrollReset: true,
                      })
                    }
                    className={`px-3.5 py-2.5 rounded-lg text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#111111] text-white'
                        : 'text-[#57534E] hover:text-[#111111]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Service Cards Grid */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
            {showCourses &&
              COURSE_CATALOG.map((course) => (
                <article
                  key={course.slug}
                  className="rounded-2xl bg-white border border-[#D8D3C9] hover:border-[#111111] transition-colors flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <Link
                      to={`/courses/${course.slug}`}
                      className="block w-full relative overflow-hidden bg-white border-b border-[#D8D3C9]"
                    >
                      {course.banner ? (
                        <img
                          src={course.banner.src}
                          alt={course.banner.alt}
                          loading="lazy"
                          className="w-full aspect-video object-cover object-center"
                        />
                      ) : (
                        <div className="w-full aspect-video flex items-center justify-center bg-[#F3EEE3] text-[#B94414]">
                          <GraduationCap size={36} aria-hidden="true" />
                        </div>
                      )}
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-[#111111]/85 text-white text-[10px] font-bold uppercase tracking-wider">
                        Live Cohort
                      </span>
                    </Link>

                    <div className="p-5 sm:p-6 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#B94414]">
                          Education &amp; Training
                        </span>
                        <div className="text-right tabular-nums shrink-0">
                          <span className="block text-[11px] text-[#6B6862] line-through">
                            {course.marketFee}
                          </span>
                          <span className="text-xs font-extrabold text-[#111111]">
                            {course.fee}
                          </span>
                        </div>
                      </div>

                      <h2 className="text-lg font-extrabold text-[#111111] leading-snug">
                        {course.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                        {course.summary}
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#57534E]">
                        <Clock size={12} className="text-[#B94414]" aria-hidden="true" />
                        <span>{course.duration} · {course.trainingHours} hrs</span>
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#EAE3D5] grid grid-cols-2 gap-2">
                    <Link
                      to={`/courses/${course.slug}`}
                      className="inline-flex items-center justify-center rounded-xl border border-[#D8D3C9] bg-[#F3EEE3]/40 px-3 py-2 text-xs font-semibold text-[#111111] hover:border-[#111111] transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      to={`/courses/${course.slug}`}
                      className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#111111] px-3 py-2 text-xs font-semibold text-white hover:bg-[#D9541E] transition-colors"
                    >
                      Get Started <ArrowRight size={12} />
                    </Link>
                  </div>
                </article>
              ))}

            {items.map((service) => {
              const offer = SERVICE_CATALOG.find((item) => item.id === service.offerServiceId);
              return (
                <article
                  key={service.slug}
                  className="rounded-2xl bg-white border border-[#D8D3C9] hover:border-[#111111] transition-colors flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setPreviewService(service)}
                      className="w-full relative overflow-hidden bg-white border-b border-[#D8D3C9] group cursor-pointer block text-left"
                      aria-label={`Preview ${service.name} details`}
                    >
                      <img
                        src={service.previewImage}
                        alt={service.previewAlt}
                        loading="lazy"
                        className="w-full aspect-video object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#111111]/85 text-white text-[11px] font-medium">
                        <Eye size={12} /> Preview
                      </span>
                    </button>

                    <div className="p-5 sm:p-6 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#57534E]">
                          {service.slug === 'final-year-projects' ? 'Education & Training' : service.badge}
                        </span>
                        {offer ? (
                          <OfferPrice
                            standardPrice={offer.standardPrice}
                            offerPrice={offer.price}
                            startingFrom={service.categoryLabel !== 'Career Branding'}
                            compact
                          />
                        ) : (
                          <span className="text-xs font-bold text-[#111111] tabular-nums shrink-0">
                            {service.priceTag}
                          </span>
                        )}
                      </div>

                      <h2 className="text-lg font-extrabold text-[#111111] leading-snug">
                        {service.name}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                        {service.shortDesc}
                      </p>
                      <ul aria-label="Included deliverables" className="space-y-1.5 text-xs text-[#111111]">
                        {service.deliverables.slice(0, 2).map((deliverable) => (
                          <li key={deliverable.title} className="flex items-start gap-1.5">
                            <CheckCircle2 size={13} className="text-[#16845B] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{deliverable.title}</span>
                          </li>
                        ))}
                      </ul>
                      {offer && (
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#57534E]">
                          <Clock size={12} className="text-[#B94414]" aria-hidden="true" />
                          <span>Est. timeline: {offer.turnaround}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#EAE3D5] grid grid-cols-2 gap-2">
                    <Link
                      to={service.canonicalPath}
                      className="inline-flex items-center justify-center rounded-xl border border-[#D8D3C9] bg-[#F3EEE3]/40 px-3 py-2 text-xs font-semibold text-[#111111] hover:border-[#111111] transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      to={`/request-service?service=${encodeURIComponent(service.slug)}`}
                      className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#111111] px-3 py-2 text-xs font-semibold text-white hover:bg-[#D9541E] transition-colors"
                    >
                      Get Started <ArrowRight size={12} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom Custom Builder Strip */}
          <div className="mt-12 p-6 rounded-2xl bg-white border border-[#D8D3C9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm text-[#111111]">
                <strong className="font-bold">Need multiple services?</strong>{' '}
                <span className="text-[#57534E]">
                  Combine 2 or more services in our custom bundle calculator to save 10%–20% automatically.
                </span>
              </p>
              <p className="text-xs text-[#57534E]">
                All 19 studio services map to 18 selectable items in the Custom Package Builder (Naukri &amp; Indeed combined into one ₹239 item).
              </p>
            </div>
            <Link
              to="/custom-package-builder"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B94414] hover:underline shrink-0"
            >
              Build Your Package <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Preview Dialog */}
      <Dialog
        isOpen={Boolean(previewService)}
        onClose={() => setPreviewService(null)}
        title={previewService?.name}
        subtitle={previewService?.badge}
        maxWidthClass="max-w-3xl"
      >
        {previewService && (
          <div className="p-6 space-y-6">
            <div className="rounded-xl overflow-hidden border border-[#D8D3C9] bg-[#F3EEE3]">
              <img
                src={previewService.previewImage}
                alt={previewService.previewAlt}
                className="w-full h-auto object-contain"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#57534E]">
                  Core Deliverables
                </p>
                {previewService.deliverables.slice(0, 4).map((d) => (
                  <div key={d.title} className="flex items-start gap-2 text-xs sm:text-sm text-[#111111]">
                    <CheckCircle2 size={15} className="text-[#16845B] shrink-0 mt-0.5" />
                    <span>
                      <strong className="font-semibold">{d.title}:</strong>{' '}
                      <span className="text-[#57534E]">{d.desc}</span>
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-xl bg-[#F3EEE3]/60 border border-[#D8D3C9] flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#57534E]">
                    Pricing &amp; Next Step
                  </p>
                  {(() => {
                    const offer = SERVICE_CATALOG.find(
                      (item) => item.id === previewService.offerServiceId
                    );
                    return offer ? (
                      <div className="space-y-2">
                        <OfferPrice
                          standardPrice={offer.standardPrice}
                          offerPrice={offer.price}
                          startingFrom={previewService.categoryLabel !== 'Career Branding'}
                        />
                        <p className="text-xs text-[#57534E] leading-relaxed">
                          Exclusive launch offer · 20% OFF · Est. {offer.turnaround}
                        </p>
                      </div>
                    ) : (
                      <p className="text-sm text-[#111111] leading-relaxed">
                        {previewService.pricingSummary}
                      </p>
                    );
                  })()}
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Link
                    to={previewService.canonicalPath}
                    onClick={() => setPreviewService(null)}
                    className="flex-1"
                  >
                    <Button variant="dark" className="w-full">
                      View Details <ArrowRight size={14} />
                    </Button>
                  </Link>
                  <a
                    href={buildWhatsAppUrl(previewService)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button variant="primary" className="w-full">
                      <MessageCircle size={14} /> WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </main>
  );
};
