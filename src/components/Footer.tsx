import { Clock, Instagram, Linkedin, MapPin, Phone } from 'lucide-react';
import { MEDIA_ASSETS, SITE_CONFIG } from '../data/siteConfig';
import type { LegalTab } from './LegalModal';

interface FooterProps {
  onOpenCounselling: (options: { source: string; defaultCourse?: string }) => void;
  onOpenLegal: (tab: LegalTab) => void;
  seoMode?: boolean;
}

const POPULAR_COURSES = [
  { label: 'MBA – Master of Business Administration', slug: 'mba-admission-2027' },
  { label: 'B.Tech – Bachelor of Technology', slug: 'btech-admission-2027' },
  { label: 'BBA – Bachelor of Business Administration', slug: 'bba-admission-2027' },
  { label: 'BCA – Bachelor of Computer Applications', slug: 'bca-admission-2027' },
  { label: 'Pharmacy – Bachelor of Pharmacy', slug: 'pharmacy-admission-2027' },
  { label: 'MCA – Master of Computer Applications', slug: 'mca-admission-2027' },
];

const ADMISSION_SERVICES = [
  'Career & Course Guidance',
  'College Shortlisting',
  'Entrance Exam Awareness',
  'Application Assistance',
  'Scholarship Information',
  'Education Loan Guidance',
];

const QUICK_LINKS = [
  { label: 'Home', href: '#home', seoHref: '/' },
  { label: 'Explore Courses', href: '#courses', seoHref: '/courses' },
  { label: 'Universities', href: '#universities', seoHref: '/universities' },
  { label: 'Resources', href: '#resources', seoHref: '/blog' },
  { label: 'FAQs', href: '#faq', seoHref: '/admission-counselling' },
];

export function Footer({ onOpenCounselling, onOpenLegal, seoMode = false }: FooterProps) {
  const { contact, social } = SITE_CONFIG;
  const activeSocials = [
    { label: 'Instagram', url: social.instagram, icon: Instagram },
    { label: 'LinkedIn', url: social.linkedin, icon: Linkedin },
    { label: 'YouTube', url: social.youtube },
    { label: 'Facebook', url: social.facebook },
  ].filter((item) => Boolean(item.url));

  return (
    <footer className="bg-[#0B1433] pt-16 pb-24 text-slate-300 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a
              href={seoMode ? '/' : '#home'}
              aria-label={`${SITE_CONFIG.brandName} – ${SITE_CONFIG.tagline}`}
              className="inline-flex items-center p-0"
            >
              <img
                src={MEDIA_ASSETS.logoDarkBg}
                alt={`${SITE_CONFIG.brandName} – ${SITE_CONFIG.tagline}`}
                width={1926}
                height={619}
                className="h-12 w-auto object-contain sm:h-14"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.description}
            </p>

            {activeSocials.length > 0 && (
              <div className="mt-6">
                <h3 className="font-display text-sm font-bold text-white">Connect With Us</h3>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {activeSocials.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.label}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Follow AdmitEase on ${item.label}`}
                        title={`Follow AdmitEase on ${item.label}`}
                        className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC857] hover:bg-[#FFC857] hover:text-[#0B1433] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC857]"
                      >
                        {Icon ? <Icon className="h-5 w-5" aria-hidden="true" /> : item.label[0]}
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Popular courses */}
          <div>
            <h3 className="font-display text-sm font-bold text-white">Popular Courses</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {POPULAR_COURSES.map((course) => (
                <li key={course.slug}>
                  {seoMode ? (
                    <a
                      href={`/courses/${course.slug}`}
                      className="text-left transition-colors hover:text-white"
                    >
                      {course.label.split(' – ')[0]}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCounselling({
                          source: 'footer_course_click',
                          defaultCourse: course.label,
                        })
                      }
                      className="text-left transition-colors hover:text-white"
                    >
                      {course.label.split(' – ')[0]}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services + Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold text-white">Admission Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {ADMISSION_SERVICES.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          {/* Quick links & Contact */}
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-sm font-bold text-white">Quick Links</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={seoMode ? link.seoHref : link.href}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white">Contact</h3>
              <ul className="mt-3 space-y-2.5 text-xs text-slate-400">
                <li className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFC857]" />
                  <a href={`tel:${contact.phone}`} className="font-medium text-white hover:text-[#FFC857]">
                    {contact.displayPhone}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFC857]" />
                  <span>{contact.officeHours}</span>
                </li>
                {!contact.officeAddress.includes('siteConfig.ts') && (
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFC857]" />
                    <span>{contact.officeAddress}</span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2024 {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('disclaimer')}
              className="transition-colors hover:text-white"
            >
              Disclaimer
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
