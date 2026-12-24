import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {AnimatePresence, motion} from 'framer-motion';
import {RESTAURANT_INFO} from '../data/restaurantData';

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About Us', href: '#about'},
  {label: 'Our Menu', href: '#menu'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Experiences', href: '#experiences'},
  {label: 'Reviews', href: '#reviews'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0A09]/92 backdrop-blur-md border-b border-[#D4A95B]/15 py-3.5'
          : 'bg-gradient-to-b from-[#0B0A09]/85 via-[#0B0A09]/45 to-transparent py-5'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        {/* Zone 1: Clean single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#F5EFE6] hover:text-[#E2C282] transition-colors whitespace-nowrap shrink-0"
        >
          {RESTAURANT_INFO.name}
        </a>

        {/* Zone 2: Primary navigation links (single-line, subtle underline on hover) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-[13px] font-medium tracking-[0.02em] text-[#C8BBA8] hover:text-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 group py-1"
            >
              {item.label}
              <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#D4A95B] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Reservation CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reservations"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-[0.02em] bg-[#C45A32] hover:bg-[#D4693F] text-[#F5EFE6] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A95B]"
          >
            Reserve a Table
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#F5EFE6] hover:text-[#D4A95B] border border-[#D4A95B]/25 rounded-sm transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{opacity: 0, y: -12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            aria-label="Mobile navigation"
            className="lg:hidden bg-[#100E0C]/98 backdrop-blur-lg border-b border-[#D4A95B]/20 px-6 pt-4 pb-6 mt-3"
          >
            <div className="flex flex-col divide-y divide-[#D4A95B]/10">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="py-3.5 text-base font-medium text-[#E5DACE] hover:text-[#D4A95B] transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-[#D4A95B]/50 text-xs">→</span>
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#reservations"
                  onClick={handleLinkClick}
                  className="flex items-center justify-center w-full py-3.5 text-sm font-medium bg-[#C45A32] hover:bg-[#D4693F] text-[#F5EFE6] rounded-sm transition-colors"
                >
                  Reserve a Table
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
