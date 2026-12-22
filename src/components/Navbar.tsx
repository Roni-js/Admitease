import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { MEDIA_ASSETS, SITE_CONFIG } from '../data/siteConfig';

interface NavbarProps {
  onOpenCounselling: (options?: { source?: string; mode?: 'counselling' | 'appointment' }) => void;
  seoMode?: boolean;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Explore Courses', href: '#courses' },
  { label: 'Admission Process', href: '#process' },
  { label: 'About Us', href: '#why-choose' },
  { label: 'Contact Us', href: '#contact' },
];

export function Navbar({ onOpenCounselling, seoMode = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md'
            : 'bg-[#101C46]/25 backdrop-blur-[2px]'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 px-4 sm:h-16 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Transparent AdmitEase Logo */}
          <a
            href={seoMode ? '/' : '#home'}
            aria-label={`${SITE_CONFIG.brandName} – ${SITE_CONFIG.tagline}`}
            className="inline-flex shrink-0 items-center p-0"
          >
            <img
              src={scrolled ? MEDIA_ASSETS.logo : MEDIA_ASSETS.logoDarkBg}
              alt={`${SITE_CONFIG.brandName} – ${SITE_CONFIG.tagline}`}
              width={1926}
              height={619}
              className="h-9 w-auto object-contain sm:h-10 lg:h-11"
            />
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={seoMode ? `/${link.href}` : link.href}
                className={`group relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  scrolled ? 'text-slate-700 hover:text-[#101C46]' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                    scrolled ? 'bg-[#4361EE]' : 'bg-[#FFC857]'
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action CTA + mobile trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenCounselling({ source: 'navbar_cta' })}
              className={`hidden rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-200 sm:inline-flex ${
                scrolled
                  ? 'bg-[#101C46] text-white hover:bg-[#4361EE]'
                  : 'bg-[#FFC857] text-[#101C46] hover:bg-[#f5bc43]'
              }`}
            >
              Get Free Counselling
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors lg:hidden ${
                scrolled
                  ? 'text-[#101C46] hover:bg-slate-100'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-[2px] origin-left bg-gradient-to-r from-[#4361EE] via-[#6C83FF] to-[#FFC857]"
        />
      </header>

      {/* Full-screen animated mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-[#101C46] px-6 pt-24 pb-10 text-white lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <nav className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={seoMode ? `/${link.href}` : link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index, duration: 0.2 }}
                  onClick={() => setMobileOpen(false)}
                  className="py-4 font-display text-2xl font-semibold text-white/95 transition-colors hover:text-[#FFC857]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="mt-auto space-y-4">
              <p className="text-sm text-white/70">{SITE_CONFIG.tagline}</p>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCounselling({ source: 'mobile_menu_cta' });
                }}
                className="w-full rounded-lg bg-[#FFC857] px-5 py-3.5 text-sm font-bold text-[#101C46]"
              >
                Get Free Counselling
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
