import {motion} from 'framer-motion';
import {ArrowRight, MapPin, Star} from 'lucide-react';
import {RESTAURANT_INFO} from '../data/restaurantData';
import {SafeImage} from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#0B0A09]"
    >
      {/* Full-bleed Iconic Restaurant Exterior Background */}
      <div className="absolute inset-0">
        <motion.div
          initial={{scale: 1.07}}
          animate={{scale: 1}}
          transition={{duration: 1.8, ease: [0.16, 1, 0.3, 1]}}
          className="w-full h-full"
        >
          <SafeImage
            src="/assets/aistudio/21_80b5f886.jpeg"
            alt="Urban Mayabazar terracotta exterior facade with domes, Telugu signage, palm trees, and courtyard pond"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Measured multi-stop scrim guaranteeing AA+ contrast while showcasing terracotta architecture */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/68 to-[#0B0A09]/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/85 via-[#0B0A09]/45 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Top Spacer for Fixed Header */}
      <div className="h-24 shrink-0" aria-hidden="true" />

      {/* Main Hero Statement */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-3xl"
        >
          {/* Quiet unboxed location & Telugu emblem */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] tracking-[0.08em] text-[#E2C282] mb-5">
            <span>{RESTAURANT_INFO.shortLocation}</span>
            <span aria-hidden="true" className="text-[#D4A95B]/50">
              ·
            </span>
            <span
              className="font-semibold tracking-normal text-sm"
              style={{fontFamily: 'var(--font-telugu)'}}
            >
              {RESTAURANT_INFO.teluguName} — {RESTAURANT_INFO.teluguTagline}
            </span>
          </div>

          {/* Primary Display Headline */}
          <h1 className="font-display font-semibold text-[#F5EFE6] text-[clamp(2.65rem,6vw,5.25rem)] leading-[1.03] tracking-[-0.015em] text-balance mb-6">
            The Spirit of Telugu Taste.
          </h1>

          {/* Supporting Narrative */}
          <p className="text-base sm:text-lg text-[#E0D4C4] leading-[1.65] max-w-xl mb-9 font-normal">
            Experience authentic Telugu flavours, unforgettable dining, vibrant ambience and
            memorable moments at Urban Mayabazar.
          </p>

          {/* Three Requested Prominent Actions */}
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-[0.03em] bg-[#C45A32] hover:bg-[#D4693F] text-[#F5EFE6] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A95B]"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#reservations"
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium tracking-[0.03em] border border-[#D4A95B]/65 text-[#F5EFE6] hover:bg-[#D4A95B]/15 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A95B]"
            >
              Reserve a Table
            </a>

            <a
              href={RESTAURANT_INFO.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium tracking-[0.03em] bg-[#181412]/70 hover:bg-[#241E1A]/90 border border-[#F5EFE6]/20 text-[#F5EFE6] rounded-sm transition-colors whitespace-nowrap shrink-0 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A95B]"
            >
              <MapPin className="w-4 h-4 text-[#D4A95B]" />
              <span>Get Directions</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Full-Width Verified Info Strip */}
      <div className="relative z-10 border-t border-[#D4A95B]/20 bg-[#0B0A09]/78 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-4 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 text-sm">
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] tracking-[0.08em] text-[#9A8E7D]">Google Rating</span>
            <span className="flex items-center gap-1.5 text-[#F5EFE6] font-semibold tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#D4A95B] text-[#D4A95B]" />
              {RESTAURANT_INFO.googleRating} / 5
              <span className="text-[#C8BBA8] font-normal text-xs ml-1">
                ({RESTAURANT_INFO.googleReviewCount} reviews)
              </span>
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] tracking-[0.08em] text-[#9A8E7D]">Opening Hours</span>
            <span className="text-[#F5EFE6] font-medium tabular-nums">
              {RESTAURANT_INFO.hoursShort}, Every Day
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] tracking-[0.08em] text-[#9A8E7D]">Service Options</span>
            <span className="text-[#F5EFE6] font-medium">
              Dine-in · Takeaway · Delivery
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] tracking-[0.08em] text-[#9A8E7D]">Reservations &amp; Desk</span>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="text-[#E2C282] hover:text-[#F5EFE6] font-medium tabular-nums transition-colors w-fit"
            >
              {RESTAURANT_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
