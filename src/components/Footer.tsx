import {Instagram, MapPin, Phone} from 'lucide-react';
import {MENU_CATEGORIES, RESTAURANT_INFO} from '../data/restaurantData';

const QUICK_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About Us', href: '#about'},
  {label: 'Our Menu', href: '#menu'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Experiences', href: '#experiences'},
  {label: 'Reviews', href: '#reviews'},
  {label: 'Reservations', href: '#reservations'},
  {label: 'Contact', href: '#contact'},
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#080706] border-t border-[#D4A95B]/20 pt-16 pb-10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#D4A95B]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-display text-3xl font-semibold text-[#F5EFE6] tracking-tight inline-block mb-2"
            >
              {RESTAURANT_INFO.name}
            </a>
            <p
              className="text-sm text-[#D4A95B] mb-4"
              style={{fontFamily: 'var(--font-telugu)'}}
            >
              {RESTAURANT_INFO.teluguName} — {RESTAURANT_INFO.teluguTagline}
            </p>
            <p className="text-sm text-[#9A8E7D] leading-relaxed max-w-sm mb-6">
              A Telugu-inspired family bar and kitchen near Sagar X Road in L.B. Nagar, Hyderabad
              serving Andhra-style flavours, crafted drinks, and live music in a warm, welcoming
              setting.
            </p>

            <div className="flex items-center gap-3">
              <a
                href={RESTAURANT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Urban Mayabazar on Instagram"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs text-[#C8BBA8] hover:text-[#F5EFE6] border border-[#D4A95B]/20 hover:border-[#D4A95B]/50 rounded-sm transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#D4A95B]" />
                <span>{RESTAURANT_INFO.instagramHandle}</span>
              </a>
              <a
                href={RESTAURANT_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Directions on Google Maps"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs text-[#C8BBA8] hover:text-[#F5EFE6] border border-[#D4A95B]/20 hover:border-[#D4A95B]/50 rounded-sm transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D4A95B]" />
                <span>Maps</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs tracking-[0.1em] text-[#E2C282] font-medium mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#9A8E7D] hover:text-[#F5EFE6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs tracking-[0.1em] text-[#E2C282] font-medium mb-4">
              Menu Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {MENU_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href="#menu"
                    className="text-[#9A8E7D] hover:text-[#F5EFE6] transition-colors"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs tracking-[0.1em] text-[#E2C282] font-medium">
              Visit Us
            </h3>
            <p className="text-sm text-[#9A8E7D] leading-relaxed">{RESTAURANT_INFO.address}</p>
            <div className="text-sm space-y-1.5">
              <p>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-[#E5DACE] hover:text-[#E2C282] tabular-nums transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4A95B]" />
                  <span>{RESTAURANT_INFO.phoneDisplay}</span>
                </a>
              </p>
              <p className="text-xs text-[#9A8E7D] tabular-nums">
                Open Daily: {RESTAURANT_INFO.hoursShort}
              </p>
              <p className="text-xs text-[#9A8E7D]">
                {RESTAURANT_INFO.services.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Tagline & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#8A7E6F]">
          <p className="text-[#C8BBA8]">{RESTAURANT_INFO.footerTagline}</p>
          <p>© {year} {RESTAURANT_INFO.fullName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
