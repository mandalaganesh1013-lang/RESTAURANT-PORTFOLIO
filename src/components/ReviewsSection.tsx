import {motion} from 'framer-motion';
import {ExternalLink, Star} from 'lucide-react';
import {RESTAURANT_INFO, REVIEW_THEMES} from '../data/restaurantData';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-[#12100E] telugu-pattern-bg border-y border-[#D4A95B]/12"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Verified Google Rating Anchor */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <p className="text-xs tracking-[0.12em] text-[#D4A95B] mb-3">
              Guest Reputation
            </p>
            <h2 className="font-display font-semibold text-[#F5EFE6] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] mb-8">
              Loved by Families, Friends &amp; Food Lovers
            </h2>

            <div className="border-y border-[#D4A95B]/25 py-8 mb-8">
              <div className="flex items-baseline gap-3 mb-3">
                <span className="font-display text-6xl sm:text-7xl font-semibold text-[#F5EFE6] tabular-nums leading-none">
                  {RESTAURANT_INFO.googleRating}
                </span>
                <span className="font-display text-3xl text-[#9A8E7D] tabular-nums">/ 5</span>
              </div>

              <div className="flex items-center gap-1.5 mb-3" aria-label="4.5 out of 5 stars">
                {[0, 1, 2, 3].map((i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#D4A95B] text-[#D4A95B]"
                    aria-hidden="true"
                  />
                ))}
                <span className="relative inline-flex w-5 h-5" aria-hidden="true">
                  <Star className="w-5 h-5 text-[#D4A95B]/35" />
                  <span className="absolute inset-0 overflow-hidden w-1/2">
                    <Star className="w-5 h-5 fill-[#D4A95B] text-[#D4A95B]" />
                  </span>
                </span>
              </div>

              <p className="text-base text-[#E5DACE] font-medium tabular-nums">
                {RESTAURANT_INFO.googleReviewCount} Google reviews
              </p>
              <p className="text-xs text-[#9A8E7D] mt-1">
                As shown in the supplied Google listing screenshot. Individual guest reviews are
                hosted directly on Google Maps.
              </p>
            </div>

            <a
              href={RESTAURANT_INFO.googleMapsReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-[0.03em] bg-[#C45A32] hover:bg-[#D4693F] text-[#F5EFE6] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A95B]"
            >
              <span>Read Google Reviews</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Review Themes Column (No fabricated individual quotes or names) */}
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.08em] text-[#9A8E7D] mb-6">
              Frequently Highlighted Themes Across Guest Feedback
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y sm:divide-y-0 border-t border-[#D4A95B]/15">
              {REVIEW_THEMES.map((theme, idx) => (
                <motion.div
                  key={theme.title}
                  initial={{opacity: 0, y: 14}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, margin: '-40px'}}
                  transition={{duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1]}}
                  className="py-5 sm:border-b border-[#D4A95B]/15"
                >
                  <p className="text-[11px] text-[#D4A95B] tabular-nums mb-1">
                    0{idx + 1}.
                  </p>
                  <h3 className="font-display text-2xl text-[#F5EFE6] font-medium mb-1.5 leading-snug">
                    {theme.title}
                  </h3>
                  <p className="text-sm text-[#C8BBA8] leading-relaxed">
                    {theme.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
