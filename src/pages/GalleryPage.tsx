import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GalleryItem, profileData } from '../data/profileData';
import { PageShell, RevealBlock } from '../components/MotionPrimitives';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

type GalleryCategory =
  | 'All'
  | 'Academic Events'
  | 'Conferences'
  | 'Workshops'
  | 'Institutional Activities';

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Academic Events',
  'Conferences',
  'Workshops',
  'Institutional Activities',
];

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return profileData.gallery;
    return profileData.gallery.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  return (
    <PageShell
      title="Gallery — Dr. Aarav Deshmukh | Academic Events & Campus Life"
      description="Photographic archive of academic convocations, keynote conferences, research laboratories, and institutional workshops."
    >
      <PageHeader
        kicker="Visual Chronicle"
        title="Academic Events, Symposia & Campus Life"
        subtitle="Curated moments from convocations, plenary keynotes, research laboratory commissions, and industry workshops. Click any photograph to inspect full-screen."
      />

      <section className="py-20 pb-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <RevealBlock className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9E7828] mb-1">
                Institutional Archive
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1528]">
                Photographic Highlights
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter gallery by event type"
              className="flex flex-wrap items-center gap-2"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0B1528] text-white'
                        : 'bg-white border border-[#E3DEC9] text-[#333E52] hover:border-[#C69D4B]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </RevealBlock>

          {/* Responsive Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-2xl overflow-hidden bg-white border border-[#E3DEC9] hover:border-[#C69D4B] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open lightbox for ${item.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B1528] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69D4B]"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#0B1528]/0 group-hover:bg-[#0B1528]/35 transition-colors duration-300 flex items-center justify-center"
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/95 text-[#0B1528] text-xs font-semibold shadow-lg">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>View Lightbox</span>
                    </span>
                  </div>
                </button>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#576275] mb-2">
                      <span className="font-medium text-[#9E7828]">
                        {item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.date}</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#0B1528] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#333E52] leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#EFECE4] text-xs text-[#576275]">
                    {item.location}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 bg-[#050B16]/94 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Lightbox Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-4 text-white"
            >
              <div className="text-xs text-[#CBD5E4]">
                <span className="font-medium text-[#E4C886]">
                  {activeItem.category}
                </span>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <span>{activeItem.date}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Lightbox Media Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            >
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute left-0 sm:left-4 z-10 w-11 h-11 rounded-full bg-[#0B1528]/85 border border-white/20 text-white hover:border-[#C69D4B] flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="max-w-5xl max-h-full flex flex-col items-center"
              >
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  className="max-h-[68vh] w-auto rounded-xl object-contain shadow-2xl border border-white/10"
                />
              </motion.div>

              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute right-0 sm:right-4 z-10 w-11 h-11 rounded-full bg-[#0B1528]/85 border border-white/20 text-white hover:border-[#C69D4B] flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Lightbox Caption Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl mx-auto text-center text-white"
            >
              <h3 className="font-serif text-xl sm:text-2xl font-semibold">
                {activeItem.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#CBD5E4]">{activeItem.caption}</p>
              <p className="mt-1 text-xs text-[#9AA7BC]">{activeItem.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
