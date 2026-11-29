import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { LOOKBOOK_ITEMS, REVIEWS } from '../data/aureoData';
import { SpotlightCard } from './SpotlightCard';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const SPAN_CLASSES: Record<(typeof LOOKBOOK_ITEMS)[number]['span'], string> = {
  large: 'md:col-span-2 md:row-span-2 min-h-[320px] md:min-h-[460px]',
  tall: 'md:col-span-1 md:row-span-2 min-h-[320px] md:min-h-[460px]',
  square: 'md:col-span-1 md:row-span-1 min-h-[240px]',
  wide: 'md:col-span-2 md:row-span-1 min-h-[240px]',
};

export function LookbookSection() {
  const [reviewIndex, setReviewIndex] = useState(0);

  const prevReview = () => {
    setReviewIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const nextReview = () => {
    setReviewIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const activeReview = REVIEWS[reviewIndex];

  return (
    <section
      id="galeria"
      className="relative border-t border-white/8 bg-[#141414] px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#F5F5F7] sm:text-5xl">
              Lookbook &amp; Atmósfera
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8E8E93]">
              Un vistazo a nuestros acabados, herramientas de acero japonés y la arquitectura íntima
              del club.
            </p>
          </div>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[220px]">
          {LOOKBOOK_ITEMS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT }}
              className={`group relative overflow-hidden rounded-2xl border border-white/8 bg-[#1C1C1E] ${SPAN_CLASSES[item.span]}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover grayscale contrast-115 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-serif text-lg font-medium text-[#F5F5F7]">{item.title}</p>
                <p className="mt-0.5 text-xs text-[#8E8E93]">{item.caption}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Minimalist Client Reviews Carousel */}
        <div className="mt-16">
          <SpotlightCard className="p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-1 text-[#C6A87C]" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#C6A87C] text-[#C6A87C]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <div className="relative mt-5 min-h-[110px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeReview.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                    >
                      <Quote className="mb-3 h-5 w-5 text-[#C6A87C]/60" aria-hidden="true" />
                      <blockquote className="font-serif text-xl leading-relaxed text-[#F5F5F7] sm:text-2xl">
                        &ldquo;{activeReview.quote}&rdquo;
                      </blockquote>
                      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                        <span className="font-semibold text-[#F5F5F7]">{activeReview.author}</span>
                        <span className="text-[#8E8E93]">·</span>
                        <span className="text-[#C6A87C]">{activeReview.service}</span>
                        <span className="text-[#8E8E93]">·</span>
                        <span className="text-[#8E8E93]">{activeReview.date}</span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end md:self-center">
                <button
                  type="button"
                  onClick={prevReview}
                  aria-label="Reseña anterior"
                  className="btn-press inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#141414] text-[#F5F5F7] hover:border-[#C6A87C] hover:text-[#C6A87C]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="min-w-[3rem] text-center text-xs font-medium text-[#8E8E93] tabular-nums">
                  {reviewIndex + 1} / {REVIEWS.length}
                </span>
                <button
                  type="button"
                  onClick={nextReview}
                  aria-label="Siguiente reseña"
                  className="btn-press inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#141414] text-[#F5F5F7] hover:border-[#C6A87C] hover:text-[#C6A87C]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
