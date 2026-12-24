import {motion} from 'framer-motion';
import {EXPERIENCE_CHAPTERS} from '../data/restaurantData';
import {SafeImage} from './SafeImage';
import {TeluguDivider} from './TeluguOrnament';

export function ExperiencesSection() {
  return (
    <section id="experiences" className="py-20 sm:py-28 bg-[#0B0A09]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-16 sm:mb-20">
          <p className="text-xs tracking-[0.12em] text-[#D4A95B] mb-3">
            The Urban Mayabazar Experience
          </p>
          <h2 className="font-display font-semibold text-[#F5EFE6] text-[clamp(2.15rem,4.2vw,3.65rem)] leading-[1.06]">
            Good Food. Great Company. Unforgettable Nights.
          </h2>
        </div>

        {/* Alternating Editorial Chapters */}
        <div className="space-y-20 sm:space-y-28">
          {EXPERIENCE_CHAPTERS.map((chapter, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={chapter.index}
                initial={{opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-80px'}}
                transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-7 overflow-hidden rounded-sm bg-[#161311] aspect-[16/10] ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <SafeImage
                    src={chapter.image}
                    alt={chapter.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>

                <div
                  className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <p className="text-xs tracking-[0.1em] text-[#D4A95B] mb-3 tabular-nums">
                    {chapter.index}. {chapter.tags.join(' · ')}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5EFE6] leading-[1.12] mb-5">
                    {chapter.title}
                  </h3>
                  <p className="text-[15px] sm:text-base text-[#C8BBA8] leading-[1.72] max-w-md mb-7">
                    {chapter.copy}
                  </p>
                  <a
                    href="#reservations"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#E2C282] hover:text-[#F5EFE6] border-b border-[#D4A95B]/45 pb-1 transition-colors"
                  >
                    <span>Plan your visit</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <TeluguDivider className="mt-20 sm:mt-24" />
      </div>
    </section>
  );
}
