import {motion} from 'framer-motion';
import {
  Globe,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Clock,
} from 'lucide-react';
import {RESTAURANT_INFO} from '../data/restaurantData';

export function ContactSection() {
  const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Urban Mayabazar – Family Bar & Kitchen, I have a quick inquiry.',
  )}`;

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#12100E] border-t border-[#D4A95B]/12"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Contact Details */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs tracking-[0.12em] text-[#D4A95B] mb-3">
                Location &amp; Contact
              </p>
              <h2 className="font-display font-semibold text-[#F5EFE6] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] mb-8">
                Find Us Near Sagar X Road
              </h2>

              <div className="space-y-6 text-sm sm:text-[15px]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#D4A95B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] tracking-[0.08em] text-[#9A8E7D] mb-1">Address</p>
                    <p className="text-[#F5EFE6] font-medium mb-0.5">{RESTAURANT_INFO.fullName}</p>
                    <p className="text-[#C8BBA8] leading-relaxed">{RESTAURANT_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#D4A95B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] tracking-[0.08em] text-[#9A8E7D] mb-1">Phone</p>
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="text-[#F5EFE6] hover:text-[#E2C282] font-medium tabular-nums transition-colors"
                    >
                      {RESTAURANT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#D4A95B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] tracking-[0.08em] text-[#9A8E7D] mb-1">Hours</p>
                    <p className="text-[#F5EFE6] tabular-nums">
                      {RESTAURANT_INFO.hoursShort}, every day
                    </p>
                    <p className="text-xs text-[#9A8E7D] mt-0.5">
                      Holiday hours may vary.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Globe className="w-5 h-5 text-[#D4A95B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] tracking-[0.08em] text-[#9A8E7D] mb-1">Website</p>
                    <a
                      href={RESTAURANT_INFO.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E2C282] hover:text-[#F5EFE6] transition-colors"
                    >
                      {RESTAURANT_INFO.website}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram className="w-5 h-5 text-[#D4A95B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] tracking-[0.08em] text-[#9A8E7D] mb-1">Instagram</p>
                    <a
                      href={RESTAURANT_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E2C282] hover:text-[#F5EFE6] transition-colors"
                    >
                      {RESTAURANT_INFO.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={RESTAURANT_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#C45A32] hover:bg-[#D4693F] text-[#F5EFE6] rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium border border-[#D4A95B]/45 text-[#F5EFE6] hover:bg-[#D4A95B]/12 rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#D4A95B]" />
                <span>Call Now</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium border border-[#F5EFE6]/20 text-[#F5EFE6] hover:bg-[#F5EFE6]/10 rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#D4A95B]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Embedded Google Maps Location */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 min-h-[380px] lg:min-h-[500px] overflow-hidden rounded-sm border border-[#D4A95B]/20 bg-[#181412]"
          >
            <iframe
              title="Urban Mayabazar – Family Bar & Kitchen on Google Maps"
              src={RESTAURANT_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="w-full h-full min-h-[380px] lg:min-h-[500px] border-0 grayscale-[20%] contrast-[1.05]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
