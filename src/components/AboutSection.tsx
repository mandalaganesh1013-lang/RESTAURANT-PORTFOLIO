import {motion} from 'framer-motion';
import {RESTAURANT_INFO} from '../data/restaurantData';
import {SafeImage} from './SafeImage';
import {TeluguDivider} from './TeluguOrnament';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-[#0B0A09] overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Story Column */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs tracking-[0.12em] text-[#D4A95B] mb-4">
                About Urban Mayabazar
              </p>

              <h2 className="font-display font-semibold text-[#F5EFE6] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] mb-6">
                More Than a Restaurant. It’s an Experience.
              </h2>

              <div className="space-y-5 text-[15px] sm:text-base text-[#C8BBA8] leading-[1.72]">
                <p>
                  Welcome to <strong className="text-[#F5EFE6] font-medium">Urban Mayabazar – Family Bar &amp; Kitchen</strong>,
                  where Telugu culinary traditions meet contemporary dining. Located near Sagar X
                  Road in L.B. Nagar, Hyderabad, Urban Mayabazar brings together flavourful
                  Andhra-inspired food, welcoming hospitality, stylish interiors, and lively
                  entertainment.
                </p>
                <p>
                  Whether you’re planning a family dinner, catching up with friends, enjoying a
                  special evening, or celebrating a memorable occasion, Urban Mayabazar offers a
                  place to enjoy good food and great company.
                </p>
              </div>
            </div>

            {/* Verified Service Facts — clean unboxed hairline grid */}
            <div className="mt-10 pt-8 border-t border-[#D4A95B]/15 grid grid-cols-2 gap-y-5 gap-x-6">
              <div>
                <p className="text-[11px] tracking-[0.08em] text-[#9A8E7D] mb-1">Category</p>
                <p className="text-sm text-[#F5EFE6] font-medium">{RESTAURANT_INFO.categoryLabel}</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.08em] text-[#9A8E7D] mb-1">Dining &amp; Takeout</p>
                <p className="text-sm text-[#F5EFE6] font-medium">Dine-in · Takeaway</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.08em] text-[#9A8E7D] mb-1">Delivery</p>
                <p className="text-sm text-[#F5EFE6] font-medium">No-contact delivery</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.08em] text-[#9A8E7D] mb-1">Hospitality</p>
                <p className="text-sm text-[#F5EFE6] font-medium">LGBTQ+ friendly</p>
              </div>
            </div>
          </motion.div>

          {/* Architectural Photo Mosaic using real uploaded photos */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-5 items-stretch"
          >
            {/* Large Primary Interior Image */}
            <div className="col-span-12 sm:col-span-7 relative overflow-hidden rounded-sm bg-[#161311] min-h-[340px] sm:min-h-[460px]">
              <SafeImage
                src="/assets/aistudio/4_e1493f25.jpeg"
                alt="Double-height interior dining hall of Urban Mayabazar with golden murals and entertainment screen"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0B0A09]/85 via-[#0B0A09]/35 to-transparent">
                <p className="text-xs text-[#E2C282]">Main Dining Hall &amp; Big Screen</p>
              </div>
            </div>

            {/* Stacked Courtyard + Heritage Feast Mural */}
            <div className="col-span-12 sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-4 sm:gap-5">
              <div className="relative overflow-hidden rounded-sm bg-[#161311] aspect-[4/3] sm:aspect-auto sm:flex-1">
                <SafeImage
                  src="/assets/aistudio/3_90098006.jpeg"
                  alt="Sunlit terracotta staircase and wooden courtyard deck at Urban Mayabazar"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#0B0A09]/85 to-transparent">
                  <p className="text-xs text-[#E2C282]">Terracotta Courtyard</p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-sm bg-[#161311] aspect-[4/3] sm:aspect-auto sm:flex-1">
                <SafeImage
                  src="/assets/extracted/mayabazar_feast_mural.jpg"
                  alt="Hand-painted Mayabazar feast mural celebrating Telugu cinematic heritage inside the restaurant"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#0B0A09]/85 to-transparent">
                  <p className="text-xs text-[#E2C282]">The Mayabazar Feast Mural</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <TeluguDivider className="mt-20 sm:mt-24" />
      </div>
    </section>
  );
}
