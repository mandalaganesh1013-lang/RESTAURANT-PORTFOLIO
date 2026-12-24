import {motion} from 'framer-motion';
import {
  Flame,
  Music,
  ShoppingBag,
  Sparkles,
  Users,
  UtensilsCrossed,
  Wine,
  HeartHandshake,
} from 'lucide-react';
import {SafeImage} from './SafeImage';

const HIGHLIGHTS = [
  {
    icon: UtensilsCrossed,
    title: 'Authentic Telugu Flavours',
    description:
      'Rooted in Telugu culinary traditions with hearty home-style classics and regional favourites.',
    image: '/assets/extracted/food_chicken_pulao.jpg',
    alt: 'Spiced Telugu rice and chicken plate served at Urban Mayabazar',
    span: 'md:col-span-2',
  },
  {
    icon: Flame,
    title: 'Andhra-Inspired Cuisine',
    description:
      'Bold chilli, curry leaf, ghee roast, and gongura preparations crafted for spice lovers.',
    image: '/assets/extracted/food_chicken_starter.jpg',
    alt: 'Andhra-style fiery starter with green chillies and curry leaves',
    span: 'md:col-span-1',
  },
  {
    icon: Sparkles,
    title: 'Stylish Dining Ambience',
    description:
      'Terracotta arches, heritage wood doors, warm timber rafters, and courtyard greenery.',
    image: '/assets/extracted/exterior_night_glow.jpg',
    alt: 'Evening illumination of Urban Mayabazar terracotta exterior',
    span: 'md:col-span-1',
  },
  {
    icon: Music,
    title: 'Live Music',
    description:
      'High-energy live Telugu band performances and large-screen entertainment on the main floor.',
    image: '/assets/extracted/threeory_live_band.jpg',
    alt: 'Live band performing on stage inside Urban Mayabazar',
    span: 'md:col-span-2',
  },
  {
    icon: Wine,
    title: 'Bar Experience',
    description:
      'A fully stocked arched bar serving crafted cocktails and evening pours in a lively setting.',
    image: '/assets/aistudio/20_20c40a1a.jpeg',
    alt: 'The arched bar wall stocked with spirits under timber beams',
    span: 'md:col-span-1',
  },
  {
    icon: HeartHandshake,
    title: 'Family-Friendly Atmosphere',
    description:
      'Comfortable lounge booths and welcoming hospitality for families, couples, and all guests.',
    span: 'md:col-span-1',
  },
  {
    icon: Users,
    title: 'Group Dining',
    description:
      'Spacious multi-level seating ideal for friends’ reunions, team outings, and celebrations.',
    span: 'md:col-span-1',
  },
  {
    icon: ShoppingBag,
    title: 'Takeaway and Delivery',
    description:
      'Enjoy Urban Mayabazar favourites at home with convenient takeaway and no-contact delivery.',
    span: 'md:col-span-1',
  },
];

export function HighlightsSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#12100E] telugu-pattern-bg border-y border-[#D4A95B]/12">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.12em] text-[#D4A95B] mb-3">
              Signature Pillars
            </p>
            <h2 className="font-display font-semibold text-[#F5EFE6] text-[clamp(2rem,3.5vw,3rem)] leading-[1.08]">
              Crafted for Flavour, Ambience &amp; Gatherings
            </h2>
          </div>
          <p className="text-sm text-[#9A8E7D] max-w-sm leading-relaxed">
            Every detail across our dining hall, bar, and courtyard is designed around warm Telugu
            hospitality.
          </p>
        </div>

        {/* Photographic Bento Row (5 cards across 2 balanced rows) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
          {HIGHLIGHTS.slice(0, 4).map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1]}}
                className={`group relative overflow-hidden rounded-sm border border-[#D4A95B]/15 bg-[#181412] min-h-[260px] sm:min-h-[300px] ${item.span}`}
              >
                {item.image && (
                  <SafeImage
                    src={item.image}
                    alt={item.alt || item.title}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/95 via-[#0B0A09]/58 to-[#0B0A09]/20" />
                <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-end">
                  <Icon className="w-5 h-5 text-[#D4A95B] mb-3" strokeWidth={1.6} />
                  <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#F5EFE6] mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#D6C9B8] leading-relaxed max-w-md">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Lower Editorial Row (Bar feature + 3 clean typographic pillars) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HIGHLIGHTS.slice(4).map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1]}}
                className="group relative overflow-hidden rounded-sm border border-[#D4A95B]/15 bg-[#161311] p-6 sm:p-7 flex flex-col justify-between min-h-[210px] hover:border-[#D4A95B]/35 transition-colors"
              >
                {item.image && (
                  <>
                    <SafeImage
                      src={item.image}
                      alt={item.alt || item.title}
                      className="absolute inset-0 w-full h-full object-cover object-center opacity-35 group-hover:opacity-45 transition-opacity duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/95 via-[#0B0A09]/70 to-[#0B0A09]/55" />
                  </>
                )}
                <div className="relative z-10">
                  <Icon className="w-5 h-5 text-[#D4A95B] mb-5" strokeWidth={1.6} />
                  <h3 className="font-display text-2xl font-semibold text-[#F5EFE6] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#C8BBA8] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
