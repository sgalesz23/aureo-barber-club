import { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MoveHorizontal,
  Quote,
  Star,
  X,
} from 'lucide-react';
import { LOOKBOOK_ITEMS, REVIEWS, type LookbookItem } from '../data/aureoData';
import { SpotlightCard } from './SpotlightCard';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const SPAN_CLASSES: Record<LookbookItem['span'], string> = {
  large: 'md:col-span-2 md:row-span-2 min-h-[300px] md:min-h-[460px]',
  tall: 'md:col-span-1 md:row-span-2 min-h-[300px] md:min-h-[460px]',
  square: 'md:col-span-1 md:row-span-1 min-h-[240px]',
  wide: 'md:col-span-2 md:row-span-1 min-h-[240px]',
};

export function LookbookSection() {
  const [lightboxItem, setLightboxItem] = useState<LookbookItem | null>(null);
  const [reviewIndex, setReviewIndex] = useState(0);

  // 1:1 Gesture drag value for reviews carousel
  const dragX = useMotionValue(0);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowRight') {
        const idx = LOOKBOOK_ITEMS.findIndex((i) => i.id === lightboxItem.id);
        setLightboxItem(LOOKBOOK_ITEMS[(idx + 1) % LOOKBOOK_ITEMS.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = LOOKBOOK_ITEMS.findIndex((i) => i.id === lightboxItem.id);
        setLightboxItem(LOOKBOOK_ITEMS[(idx - 1 + LOOKBOOK_ITEMS.length) % LOOKBOOK_ITEMS.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const goReview = (nextIdx: number) => {
    const normalized = (nextIdx + REVIEWS.length) % REVIEWS.length;
    setReviewIndex(normalized);
  };

  const activeReview = REVIEWS[reviewIndex];

  return (
    <section
      id="galeria"
      className="relative z-10 border-t border-[#F3E9D2]/10 px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="max-w-2xl"
        >
          <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#FAF8F5] sm:text-5xl">
            Lookbook &amp; Reseñas
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9DB2A8]">
            Cortes reales, herramientas de autor y el pulso del salón. Toca cualquier fotografía
            para ampliarla.
          </p>
        </motion.div>

        {/* Interactive Bento Grid with Lightbox */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[220px]">
          {LOOKBOOK_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT }}
              className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-[#F3E9D2]/12 bg-[#13261F] text-left focus-visible:ring-2 focus-visible:ring-[#E85D3F] ${SPAN_CLASSES[item.span]}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover contrast-105 saturate-90 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-106"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1914]/92 via-[#0B1914]/25 to-transparent" />

              {/* Floating style tag & expand affordance */}
              <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#F3E9D2]/20 bg-[#0B1914]/75 px-3 py-1 text-[11px] font-semibold text-[#F3E9D2] backdrop-blur-md">
                  {item.styleTag}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F3E9D2]/20 bg-[#0B1914]/75 text-[#FAF8F5] opacity-80 backdrop-blur-md transition-all duration-200 group-hover:scale-105 group-hover:border-[#E85D3F] group-hover:bg-[#E85D3F] group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-serif text-lg font-medium text-[#FAF8F5]">{item.title}</p>
                <p className="mt-0.5 text-xs text-[#9DB2A8]">{item.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Draggable Interactive Reviews Carousel */}
        <div className="mt-16">
          <SpotlightCard className="p-7 sm:p-10">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1.5" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#E85D3F] text-[#E85D3F]"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-2 text-xs font-medium text-[#F3E9D2]">4.9 / 5 en reseñas</span>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs text-[#9DB2A8]">
                <MoveHorizontal className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                <span>Desliza la tarjeta o usa las flechas</span>
              </span>
            </div>

            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReview.id}
                  drag="x"
                  style={{ x: dragX, touchAction: 'pan-y' }}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  dragMomentum={false}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -70 || info.velocity.x < -450) {
                      animate(dragX, 0, { type: 'spring', duration: 0.35, bounce: 0.15 });
                      goReview(reviewIndex + 1);
                    } else if (info.offset.x > 70 || info.velocity.x > 450) {
                      animate(dragX, 0, { type: 'spring', duration: 0.35, bounce: 0.15 });
                      goReview(reviewIndex - 1);
                    } else {
                      animate(dragX, 0, {
                        type: 'spring',
                        duration: 0.4,
                        bounce: 0.2,
                        velocity: info.velocity.x,
                      });
                    }
                  }}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                  className="cursor-grab rounded-2xl border border-[#F3E9D2]/10 bg-[#0B1914]/55 p-6 active:cursor-grabbing sm:p-8"
                >
                  <Quote className="mb-3 h-5 w-5 text-[#E85D3F]" aria-hidden="true" />
                  <blockquote className="font-serif text-xl leading-relaxed text-[#FAF8F5] sm:text-2xl">
                    &ldquo;{activeReview.quote}&rdquo;
                  </blockquote>
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="font-semibold text-[#FAF8F5]">{activeReview.author}</span>
                    <span className="text-[#9DB2A8]">·</span>
                    <span className="text-[#E85D3F]">{activeReview.service}</span>
                    <span className="text-[#9DB2A8]">·</span>
                    <span className="text-[#9DB2A8]">{activeReview.date}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {REVIEWS.map((rev, idx) => (
                  <button
                    key={rev.id}
                    type="button"
                    aria-label={`Ver reseña ${idx + 1}`}
                    onClick={() => goReview(idx)}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                      idx === reviewIndex ? 'w-7 bg-[#E85D3F]' : 'w-2 bg-[#F3E9D2]/25 hover:bg-[#F3E9D2]/50'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => goReview(reviewIndex - 1)}
                  aria-label="Reseña anterior"
                  className="btn-press inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/15 bg-[#0B1914]/70 text-[#FAF8F5] hover:border-[#E85D3F] hover:text-[#E85D3F]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => goReview(reviewIndex + 1)}
                  aria-label="Siguiente reseña"
                  className="btn-press inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/15 bg-[#0B1914]/70 text-[#FAF8F5] hover:border-[#E85D3F] hover:text-[#E85D3F]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>

      {/* Lookbook Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setLightboxItem(null)}
              className="fixed inset-0 bg-[#050C09]/88 backdrop-blur-lg"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-[#F3E9D2]/18 bg-[#13261F] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Cerrar vista ampliada"
                className="btn-press absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/20 bg-[#0B1914]/80 text-[#FAF8F5] backdrop-blur-md hover:border-[#E85D3F] hover:bg-[#E85D3F]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B1914]">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                <div>
                  <span className="inline-block rounded-full bg-[#E85D3F]/18 px-3 py-1 text-xs font-semibold text-[#E85D3F]">
                    {lightboxItem.styleTag}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#FAF8F5]">
                    {lightboxItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#9DB2A8]">
                    {lightboxItem.caption} · Por{' '}
                    <span className="text-[#F3E9D2]">{lightboxItem.barber}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = LOOKBOOK_ITEMS.findIndex((i) => i.id === lightboxItem.id);
                      setLightboxItem(
                        LOOKBOOK_ITEMS[(idx - 1 + LOOKBOOK_ITEMS.length) % LOOKBOOK_ITEMS.length]
                      );
                    }}
                    aria-label="Foto anterior"
                    className="btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/15 bg-[#0B1914]/70 text-[#FAF8F5] hover:border-[#E85D3F]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = LOOKBOOK_ITEMS.findIndex((i) => i.id === lightboxItem.id);
                      setLightboxItem(LOOKBOOK_ITEMS[(idx + 1) % LOOKBOOK_ITEMS.length]);
                    }}
                    aria-label="Siguiente foto"
                    className="btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/15 bg-[#0B1914]/70 text-[#FAF8F5] hover:border-[#E85D3F]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
