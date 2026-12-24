import {useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategoryId,
} from '../data/restaurantData';
import {SafeImage} from './SafeImage';
import {TeluguDivider} from './TeluguOrnament';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-[#12100E] border-y border-[#D4A95B]/12"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.12em] text-[#D4A95B] mb-3">
              Gallery &amp; Ambience
            </p>
            <h2 className="font-display font-semibold text-[#F5EFE6] text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.06]">
              Inside Urban Mayabazar
            </h2>
          </div>
          <p className="text-sm text-[#9A8E7D] max-w-sm leading-relaxed">
            Authentic photographs of our terracotta facade, courtyard pond, dining halls, arched
            bar, dishes, and live band nights.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 pb-6 mb-8 border-b border-[#D4A95B]/15"
          role="tablist"
          aria-label="Gallery categories"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(category.id);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#C45A32] text-[#F5EFE6]'
                    : 'bg-[#191512] text-[#C8BBA8] hover:text-[#F5EFE6] border border-[#D4A95B]/15'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Masonry-style Editorial Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
          {visibleItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
              onClick={() => setLightboxIndex(idx)}
              className="group relative block w-full overflow-hidden rounded-sm bg-[#191512] text-left break-inside-avoid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A95B]"
            >
              <div className={`w-full overflow-hidden ${item.aspectClass || 'aspect-[4/3]'}`}>
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/88 via-[#0B0A09]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-sm bg-[#0B0A09]/65 border border-[#D4A95B]/30 flex items-center justify-center text-[#F5EFE6] opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-3.5 h-3.5" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-[11px] tracking-[0.06em] text-[#E2C282] mb-0.5">
                  {item.categoryLabel}
                </p>
                <p className="font-display text-xl text-[#F5EFE6] font-medium leading-snug">
                  {item.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        <TeluguDivider className="mt-20 sm:mt-24" />
      </div>

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 bg-[#050404]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 text-sm">
              <div>
                <p className="text-xs text-[#E2C282]">{activePhoto.categoryLabel}</p>
                <h3 className="font-display text-2xl text-[#F5EFE6] font-semibold">
                  {activePhoto.title}
                </h3>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-[#9A8E7D] tabular-nums">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image viewer"
                  className="p-2.5 text-[#F5EFE6] border border-[#D4A95B]/30 hover:bg-[#D4A95B]/15 rounded-sm transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Active Image */}
            <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + visibleItems.length) % visibleItems.length,
                  )
                }
                aria-label="Previous photo"
                className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#161311]/85 border border-[#D4A95B]/25 text-[#F5EFE6] hover:border-[#D4A95B] transition-colors mr-4 shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.div
                key={activePhoto.id}
                initial={{opacity: 0, scale: 0.98}}
                animate={{opacity: 1, scale: 1}}
                transition={{duration: 0.25}}
                className="max-h-full max-w-5xl flex items-center justify-center overflow-hidden"
              >
                <SafeImage
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  loading="eager"
                  className="max-h-[72vh] w-auto object-contain rounded-sm"
                />
              </motion.div>

              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                aria-label="Next photo"
                className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#161311]/85 border border-[#D4A95B]/25 text-[#F5EFE6] hover:border-[#D4A95B] transition-colors ml-4 shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Controls & Caption */}
            <div className="flex items-center justify-between gap-4 border-t border-[#D4A95B]/15 pt-4">
              <p className="text-xs sm:text-sm text-[#C8BBA8] max-w-2xl">{activePhoto.alt}</p>
              <div className="flex sm:hidden items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visibleItems.length) % visibleItems.length,
                    )
                  }
                  aria-label="Previous photo"
                  className="p-2 border border-[#D4A95B]/25 rounded-sm text-[#F5EFE6]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                  aria-label="Next photo"
                  className="p-2 border border-[#D4A95B]/25 rounded-sm text-[#F5EFE6]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
