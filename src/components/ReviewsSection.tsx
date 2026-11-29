import { useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue } from 'motion/react';
import { ChevronLeft, ChevronRight, MoveHorizontal, Quote, Star } from 'lucide-react';
import { REVIEWS } from '../data/aureoData';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ReviewsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const dragX = useMotionValue(0);

  const goReview = (next: number) => {
    setActiveIdx((next + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section
      id="resenas"
      className="relative z-10 border-t border-[#F3E9D2]/10 bg-[#0E2019]/75 px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top split inspired by Paulina Mar's #resenas */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-light tracking-[-0.02em] text-[#FAF8F5] sm:text-5xl">
              Lo que se llevan{' '}
              <span className="italic font-normal text-[#E85D3F]">después de cada visita</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-serif text-5xl font-semibold text-[#FAF8F5] tabular-nums">
              4.9
            </span>
            <div>
              <div className="flex items-center gap-1" aria-label="4.9 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#E85D3F] text-[#E85D3F]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-1 text-xs font-medium text-[#9DB2A8]">de 5 estrellas en Google</p>
            </div>
          </div>
        </div>

        {/* Desktop 4-Column Alternating Grid (inspired by Paulina Mar) */}
        <div className="mt-12 hidden gap-6 sm:grid-cols-2 lg:grid lg:grid-cols-4">
          {REVIEWS.map((review, idx) => {
            const isAlt = idx % 2 === 1;
            return (
              <article
                key={review.id}
                className={`flex flex-col justify-between rounded-[2rem] border p-7 transition-transform duration-300 hover:-translate-y-1 ${
                  isAlt
                    ? 'border-[#E85D3F]/25 bg-[#07110D] text-[#FAF8F5]'
                    : 'border-[#F3E9D2]/12 bg-[#13261F]/90 text-[#FAF8F5]'
                }`}
              >
                <div>
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                      isAlt
                        ? 'bg-[#E85D3F]/18 text-[#E85D3F]'
                        : 'bg-[#F3E9D2]/12 text-[#F3E9D2]'
                    }`}
                  >
                    <Quote className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div className="mt-5 flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, s) => (
                      <Star
                        key={s}
                        className="h-3.5 w-3.5 fill-[#E85D3F] text-[#E85D3F]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#FAF8F5]/90">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-[#F3E9D2]/10 pt-4">
                  <p className="font-serif text-base font-medium text-[#FAF8F5]">{review.author}</p>
                  <p className="mt-0.5 text-xs text-[#E85D3F]">{review.service}</p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Draggable Mobile / Tablet Carousel with 1:1 Gesture Tracking */}
        <div className="mt-10 lg:hidden">
          <div className="mb-3 flex items-center justify-between text-xs text-[#9DB2A8]">
            <span className="inline-flex items-center gap-1.5">
              <MoveHorizontal className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
              Desliza para leer más reseñas
            </span>
            <span className="tabular-nums">
              {activeIdx + 1} / {REVIEWS.length}
            </span>
          </div>

          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.article
                key={REVIEWS[activeIdx].id}
                drag="x"
                style={{ x: dragX, touchAction: 'pan-y' }}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                dragMomentum={false}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70 || info.velocity.x < -450) {
                    animate(dragX, 0, { type: 'spring', duration: 0.35, bounce: 0.15 });
                    goReview(activeIdx + 1);
                  } else if (info.offset.x > 70 || info.velocity.x > 450) {
                    animate(dragX, 0, { type: 'spring', duration: 0.35, bounce: 0.15 });
                    goReview(activeIdx - 1);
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
                className="cursor-grab rounded-[2rem] border border-[#F3E9D2]/15 bg-[#13261F]/90 p-6 active:cursor-grabbing"
              >
                <div className="flex items-center gap-1">
                  {Array.from({ length: REVIEWS[activeIdx].rating }).map((_, s) => (
                    <Star
                      key={s}
                      className="h-4 w-4 fill-[#E85D3F] text-[#E85D3F]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 font-serif text-lg leading-relaxed text-[#FAF8F5]">
                  &ldquo;{REVIEWS[activeIdx].quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#F3E9D2]/10 pt-4 text-xs">
                  <span className="font-semibold text-[#FAF8F5]">{REVIEWS[activeIdx].author}</span>
                  <span className="text-[#E85D3F]">{REVIEWS[activeIdx].service}</span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => goReview(activeIdx - 1)}
              aria-label="Reseña anterior"
              className="btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/15 bg-[#13261F] text-[#FAF8F5]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goReview(activeIdx + 1)}
              aria-label="Siguiente reseña"
              className="btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/15 bg-[#13261F] text-[#FAF8F5]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
