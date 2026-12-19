import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu as MenuIcon,
  X,
  ChevronDown,
  ArrowRight,
  FileSearch,
  Target,
  Linkedin,
  ShieldCheck,
  SlidersHorizontal,
  GraduationCap,
} from 'lucide-react';
import { BUSINESS_SERVICES_LIST, CAREER_SERVICES_LIST } from '../../data/serviceCatalog';
import { SERVICE_CATALOG } from '../../data/bundleCatalog';
import { COURSE_CATALOG } from '../../data/courseCatalog';

const servicePrice = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const FREE_TOOL_LINKS = [
  {
    name: 'ATS Resume Checker',
    desc: 'Scan CV structure, sections & role keywords',
    to: '/free-ats-resume-checker',
    icon: FileSearch,
  },
  {
    name: 'Resume & JD Matcher',
    desc: 'Compare your resume against a job description',
    to: '/free-ats-resume-checker',
    icon: Target,
  },
  {
    name: 'LinkedIn Headline Generator',
    desc: 'Create 220-char recruiter-searchable headlines',
    to: '/linkedin-headline-generator',
    icon: Linkedin,
  },
  {
    name: 'Job Readiness Audit',
    desc: '6-checkpoint diagnostic across hiring signals',
    to: '/job-readiness-audit',
    icon: ShieldCheck,
  },
  {
    name: 'Custom Package Builder',
    desc: 'Mix services & save 10%–20% automatically',
    to: '/custom-package-builder',
    icon: SlidersHorizontal,
  },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'tools' | null>(null);
  const [hasScrolled, setHasScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 bg-[#F3EEE3]/95 backdrop-blur-md ${
        hasScrolled ? 'border-b border-[#D8D3C9]' : 'border-b border-[#D8D3C9]/60'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-18 sm:h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9541E] rounded-lg px-1 py-0.5"
        >
          <img
            src="/logo.png"
            alt=""
            aria-hidden="true"
            className="h-9 w-9 rounded-lg object-cover"
          />
          <span className="text-lg sm:text-xl font-display font-extrabold tracking-tight text-[#111111]">
            SmartScale<span className="text-[#B94414]">Tech</span>
          </span>
        </Link>

        {/* Desktop Center Navigation */}
        <div className="hidden h-full lg:flex items-center gap-3 xl:gap-6">
          <Link
            to="/"
            className={`text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap ${
              pathname === '/' ? 'text-[#B94414]' : 'text-[#111111] hover:text-[#B94414]'
            }`}
          >
            Home
          </Link>

          {/* Services Mega Menu */}
          <div
            className="flex h-full items-center"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              aria-controls={openDropdown === 'services' ? 'desktop-services-menu' : undefined}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
              }
              className={`inline-flex items-center gap-1 text-[13px] xl:text-sm font-medium transition-colors cursor-pointer py-2 whitespace-nowrap ${
                pathname.startsWith('/services')
                  ? 'text-[#B94414]'
                  : 'text-[#111111] hover:text-[#B94414]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'services' && (
              <div
                id="desktop-services-menu"
                className="absolute inset-x-4 top-full z-50 mx-auto max-w-[52rem]"
              >
                <div className="flex max-h-[calc(100dvh-5.5rem)] flex-col overflow-hidden rounded-2xl border border-[#D8D3C9] bg-white shadow-2xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8D3C9] px-4 py-2.5 bg-[#F3EEE3]/45">
                    <Link
                      to="/services"
                      onClick={() => setOpenDropdown(null)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B94414] hover:underline"
                    >
                      <span>Browse All Services</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <div className="flex items-center gap-4 text-xs font-semibold">
                      <Link
                        to="/services?track=career"
                        onClick={() => setOpenDropdown(null)}
                        className="text-[#111111] hover:text-[#B94414]"
                      >
                        Career Solutions
                      </Link>
                      <Link
                        to="/services?track=business"
                        onClick={() => setOpenDropdown(null)}
                        className="text-[#111111] hover:text-[#B94414]"
                      >
                        Business Solutions
                      </Link>
                      <Link
                        to="/services?track=education"
                        onClick={() => setOpenDropdown(null)}
                        className="text-[#111111] hover:text-[#B94414]"
                      >
                        Education &amp; Training
                      </Link>
                    </div>
                  </div>

                  <div className="min-h-0 overflow-y-auto overscroll-contain px-4 py-3">
                    <div className="grid grid-cols-2 gap-5">
                      {[
                        {
                          title: 'Career Solutions',
                          services: CAREER_SERVICES_LIST.filter((s) => s.slug !== 'final-year-projects'),
                          startingFrom: false,
                        },
                        {
                          title: 'Business Solutions',
                          services: BUSINESS_SERVICES_LIST,
                          startingFrom: true,
                        },
                      ].map(({ title, services, startingFrom }) => (
                        <div key={title}>
                          <h2 className="border-b border-[#D8D3C9] px-1.5 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#57534E]">
                            {title}
                          </h2>
                          <ul className="divide-y divide-[#EAE3D5]">
                            {services.map((service) => {
                              const offer = SERVICE_CATALOG.find((item) => item.id === service.offerServiceId);
                              return (
                                <li key={service.slug}>
                                  <Link
                                    to={service.canonicalPath}
                                    onClick={() => setOpenDropdown(null)}
                                    className="grid min-h-10 grid-cols-[minmax(0,1fr)_6.5rem] items-center gap-2 rounded-lg px-1.5 py-1.5 hover:bg-[#F3EEE3]/70 focus-visible:-outline-offset-2"
                                  >
                                    <span className="text-xs font-semibold leading-snug text-[#111111]">
                                      {service.name}
                                    </span>
                                    {offer ? (
                                      <span className="grid justify-items-end gap-0.5 text-[11px] leading-tight tabular-nums">
                                        <span className="whitespace-nowrap">
                                          <del className="text-[#6B6862]">
                                            {servicePrice.format(offer.standardPrice)}
                                          </del>{' '}
                                          <strong className="text-[#111111]">
                                            {startingFrom ? 'From ' : ''}
                                            {servicePrice.format(offer.price)}
                                          </strong>
                                        </span>
                                      </span>
                                    ) : (
                                      <span className="text-right text-[11px] text-[#57534E]">
                                        {service.priceTag}
                                      </span>
                                    )}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#D8D3C9] bg-[#F3EEE3]/35 px-4 py-2.5 text-xs font-semibold">
                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        to="/courses"
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center gap-1.5 text-[#111111] hover:text-[#B94414]"
                      >
                        <GraduationCap size={14} aria-hidden="true" />
                        <span>{COURSE_CATALOG[0]?.title ?? 'Courses'}</span>
                      </Link>
                      <Link
                        to="/final-year-projects"
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center gap-1.5 text-[#111111] hover:text-[#B94414]"
                      >
                        <span>Final Year Project Guidance</span>
                      </Link>
                    </div>
                    <Link
                      to="/custom-package-builder"
                      onClick={() => setOpenDropdown(null)}
                      className="inline-flex items-center gap-1.5 text-[#B94414] hover:underline"
                    >
                      <span>Build Your Package</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/courses"
            className={`text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap ${
              pathname.startsWith('/courses')
                ? 'text-[#B94414]'
                : 'text-[#111111] hover:text-[#B94414]'
            }`}
          >
            Courses
          </Link>

          {/* Free Tools Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('tools')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'tools'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'tools' ? null : 'tools'))
              }
              className={`inline-flex items-center gap-1 text-[13px] xl:text-sm font-medium transition-colors cursor-pointer py-2 whitespace-nowrap ${
                pathname === '/tools' ||
                pathname === '/free-ats-resume-checker' ||
                pathname === '/linkedin-headline-generator' ||
                pathname === '/job-readiness-audit'
                  ? 'text-[#B94414]'
                  : 'text-[#111111] hover:text-[#B94414]'
              }`}
            >
              <span>Free Tools</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-150 ${
                  openDropdown === 'tools' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'tools' && (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div className="rounded-2xl bg-white border border-[#D8D3C9] shadow-2xl p-2 space-y-1">
                  <Link
                    to="/tools"
                    onClick={() => setOpenDropdown(null)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#F3EEE3]/60 text-xs font-bold text-[#B94414] hover:bg-[#F3EEE3] transition-colors"
                  >
                    <span>Explore All Free Tools</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                  {FREE_TOOL_LINKS.map((tool) => (
                    <Link
                      key={tool.name}
                      to={tool.to}
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F3EEE3]/70 transition-colors group"
                    >
                      <div className="h-8 w-8 rounded-lg bg-[#F3EEE3] text-[#111111] group-hover:text-[#B94414] flex items-center justify-center shrink-0 mt-0.5">
                        <tool.icon size={15} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#111111] group-hover:text-[#B94414]">
                          {tool.name}
                        </p>
                        <p className="text-xs text-[#57534E]">{tool.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/work"
            className={`text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap ${
              pathname.startsWith('/work')
                ? 'text-[#B94414]'
                : 'text-[#111111] hover:text-[#B94414]'
            }`}
          >
            Our Work
          </Link>

          <Link
            to="/#pricing"
            className="text-[13px] xl:text-sm font-medium text-[#111111] hover:text-[#B94414] transition-colors whitespace-nowrap"
          >
            Pricing
          </Link>

          <Link
            to="/about"
            className={`text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap ${
              pathname === '/about' ? 'text-[#B94414]' : 'text-[#111111] hover:text-[#B94414]'
            }`}
          >
            About Us
          </Link>
        </div>

        {/* Right Primary CTAs */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <Link
            to="/custom-package-builder"
            className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] border border-[#D8D3C9] bg-white hover:border-[#111111] px-3.5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
          >
            Build Your Package
          </Link>

          <Link
            to="/request-service"
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 xl:px-4 py-2.5 rounded-xl bg-[#111111] hover:bg-[#D9541E] text-white text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <span className="sm:hidden">Consult</span>
            <span className="hidden sm:inline xl:hidden">Free Consultation</span>
            <span className="hidden xl:inline">Get Free Consultation</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="p-2 lg:hidden text-[#111111] hover:bg-[#EAE3D5] rounded-xl transition-colors cursor-pointer"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls={isMenuOpen ? 'mobile-navigation' : undefined}
          >
            {isMenuOpen ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[#D8D3C9] bg-[#F3EEE3] max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain"
        >
          <div className="px-4 py-6 space-y-6">
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#57534E] px-2 pb-1">
                Navigation
              </p>
              {[
                { label: 'Home', to: '/' },
                { label: 'All Services', to: '/services' },
                { label: 'Career Solutions', to: '/services?track=career' },
                { label: 'Business Solutions', to: '/services?track=business' },
                { label: 'Education & Training', to: '/services?track=education' },
                { label: 'Courses', to: '/courses' },
                { label: 'Our Work', to: '/work' },
                { label: 'Pricing & Bundles', to: '/#pricing' },
                { label: 'About Us', to: '/about' },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-base font-semibold text-[#111111] hover:bg-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="space-y-1.5 pt-4 border-t border-[#D8D3C9]">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#57534E] px-2 pb-1">
                Free Tools
              </p>
              {FREE_TOOL_LINKS.map((tool) => (
                <Link
                  key={tool.name}
                  to={tool.to}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white border border-[#D8D3C9] text-sm font-semibold text-[#111111]"
                >
                  <tool.icon size={15} className="text-[#B94414] shrink-0" />
                  <span>{tool.name}</span>
                </Link>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <Link
                to="/custom-package-builder"
                onClick={() => setIsMenuOpen(false)}
                className="w-full py-3 rounded-xl bg-white border border-[#D8D3C9] text-[#111111] text-sm font-semibold text-center"
              >
                Build Your Package
              </Link>
              <Link
                to="/request-service"
                onClick={() => setIsMenuOpen(false)}
                className="w-full py-3.5 rounded-xl bg-[#D9541E] text-white text-sm font-semibold text-center"
              >
                Get Free Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
