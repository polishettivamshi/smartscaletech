import { Link } from 'react-router-dom';
import { Linkedin, Instagram, Youtube, Send, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import { COURSE_CATALOG } from '../../data/courseCatalog';

export const Footer = () => {
  return (
    <footer id="contact" className="bg-cream-subtle/70 border-t border-border-hairline pt-16 pb-10 text-carbon">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,1fr)_minmax(0,1.2fr)] gap-8 xl:gap-5 pb-14 border-b border-border-hairline">
          {/* Brand Summary */}
          <div className="sm:col-span-2 lg:col-span-4 xl:col-span-1 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt=""
                aria-hidden="true"
                className="h-9 w-9 rounded-lg object-cover"
              />
              <span className="text-xl font-display font-extrabold tracking-tight text-carbon">
                SmartScale<span className="text-[#B94414]">Tech</span>
              </span>
            </Link>

            <p className="text-sm text-muted-accessible leading-relaxed max-w-sm">
              Smart Scale Tech (SST) is a Hitech City, Hyderabad studio delivering digital engineering, career branding, and practical AI automation across India.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { Icon: Linkedin, name: 'LinkedIn', url: 'https://www.linkedin.com/company/smartscale-tech' },
                { Icon: Instagram, name: 'Instagram', url: 'https://www.instagram.com/smartscale.tech' },
                { Icon: Youtube, name: 'YouTube', url: 'https://www.youtube.com/@smartscaletech' },
                { Icon: Send, name: 'Telegram', url: 'https://t.me/+KfP2vR94KLg2YTY1' },
                { Icon: MessageCircle, name: 'WhatsApp', url: 'https://whatsapp.com/channel/0029VbCFJRKJJhzXxOaL7g28' },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="group relative h-10 w-10 rounded-xl bg-white border border-border-hairline flex items-center justify-center text-muted-accessible hover:text-[#B94414] hover:border-carbon transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9541E]"
                >
                  <item.Icon size={17} />
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-carbon px-2.5 py-1 text-[11px] font-semibold text-white shadow-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-150 z-20"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 bg-carbon" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-carbon mb-4">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'About SmartScaleTech', to: '/about' },
                { label: 'Our Work', to: '/work' },
                { label: 'Contact Us', to: '/request-service' },
                { label: 'Pricing & Bundles', to: '/#pricing' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-muted-accessible hover:text-[#B94414] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="https://mdr-free-split.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-accessible hover:text-[#B94414] transition-colors"
                >
                  MDR Free Split
                </a>
              </li>
            </ul>
          </div>

          {/* Career Solutions */}
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-carbon mb-4">
              Career Solutions
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Resume Writing', to: '/services/resume-writing' },
                { label: 'LinkedIn Optimization', to: '/services/linkedin-optimization' },
                { label: 'Job Portal Optimization', to: '/services/naukri-optimization' },
                { label: 'Indeed Optimization', to: '/services/indeed-optimization' },
                { label: 'Interview Coaching', to: '/services/interview-coaching' },
                { label: 'GitHub Audit', to: '/services/github-audit' },
                { label: 'Cover Letters', to: '/services/cover-letter' },
                { label: 'Salary Negotiation', to: '/services/salary-negotiation' },
                { label: 'Personal Portfolio', to: '/services/personal-portfolio' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-muted-accessible hover:text-[#B94414] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Solutions */}
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-carbon mb-4">
              Business Solutions
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Website Development', to: '/services/web-development' },
                { label: 'UI/UX Design', to: '/services/ui-ux-design' },
                { label: 'AI Integration', to: '/services/ai-integration' },
                { label: 'API Development', to: '/services/api-development' },
                { label: 'Cloud & DevOps', to: '/services/cloud-devops' },
                { label: 'Digital Marketing', to: '/services/seo-growth' },
                { label: 'Content Strategy', to: '/services/content-strategy' },
                { label: 'Ad Campaigns', to: '/services/ad-campaigns' },
                { label: 'Brand Identity', to: '/services/brand-identity' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-muted-accessible hover:text-[#B94414] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-carbon mb-4">
              Education
            </h2>
            <ul className="space-y-2.5 text-sm">
              {COURSE_CATALOG.map((course) => (
                <li key={course.slug}>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="text-muted-accessible hover:text-[#B94414] transition-colors"
                  >
                    {course.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/final-year-projects"
                  className="text-muted-accessible hover:text-[#B94414] transition-colors"
                >
                  Final Year Project Guidance
                </Link>
              </li>
              <li>
                <Link
                  to="/courses"
                  className="text-muted-accessible hover:text-[#B94414] transition-colors"
                >
                  All Courses
                </Link>
              </li>
            </ul>
          </div>

          {/* Free Tools */}
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-carbon mb-4">
              Free Tools
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'ATS Resume Checker', to: '/free-ats-resume-checker' },
                { label: 'LinkedIn Headline Generator', to: '/linkedin-headline-generator' },
                { label: 'Job Readiness Audit', to: '/job-readiness-audit' },
                { label: 'Custom Package Builder', to: '/custom-package-builder' },
                { label: 'All Free Tools', to: '/tools' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-muted-accessible hover:text-[#B94414] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-carbon mb-4">
              Contact
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-muted-accessible">
              <li className="flex items-start gap-2.5">
                <Mail size={15} className="text-[#B94414] shrink-0 mt-0.5" />
                <a
                  href="mailto:smartscaletechforyou@gmail.com"
                  className="hover:text-carbon break-all"
                >
                  smartscaletechforyou@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={15} className="text-[#B94414] shrink-0 mt-0.5" />
                <a
                  href="https://wa.me/919000859695?text=Hello%20SmartScaleTech%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-carbon tabular-nums"
                >
                  +91 90008 59695
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-[#B94414] shrink-0 mt-0.5" />
                <span>Hitech City, Hyderabad, India</span>
              </li>
              <li className="pt-1 text-xs font-semibold text-carbon">
                Mon–Sat · 9:00 AM – 9:00 PM IST
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-accessible">
          <p>&copy; {new Date().getFullYear()} Smart Scale Tech (SmartScaleTech). All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <span>
              Founded by{' '}
              <a
                href="https://www.linkedin.com/in/polishettivamshi/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-carbon hover:text-[#B94414]"
              >
                Vamshi Polishetti
              </a>
            </span>
            <Link to="/privacy-policy" className="hover:text-carbon">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-carbon">
              Terms of Service
            </Link>
            <Link to="/refund-policy" className="hover:text-carbon">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
