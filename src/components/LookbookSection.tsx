import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { LOOKBOOK_ITEMS, type LookbookItem } from '../data/aureoData';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const SPAN_CLASSES: Record<LookbookItem['span'], string> = {
  large: 'col-span-2 row-span-2',
  tall: 'col-span-1 row-span-2',
  square: 'col-span-1 row-span-1',
  wide: 'col-span-2 row-span-1',
};

export function LookbookSection() {
  const [lightboxItem, setLightboxItem] = useState<LookbookItem | null>(null);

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

  return (
    <section
      id="galeria"
      className="relative z-10 border-t border-[#F3E9D2]/10 bg-[#0E2019]/75 px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <h2 className="font-serif text-3xl font-light tracking-[-0.02em] text-[#FAF8F5] sm:text-5xl">
              Galería ·{' '}
              <span className="italic font-normal text-[#F3E9D2]">conoce el club</span>
            </h2>
          </div>
          <p className="text-xs font-medium tracking-wider text-[#9DB2A8] uppercase">
            Toca una imagen para ampliarla
          </p>
        </motion.div>

        {/* 4-Column Asymmetric Bento Grid matching Paulina Mar */}
        <div className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-4 sm:auto-rows-[14rem] md:grid-cols-4">
          {LOOKBOOK_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_OUT }}
              className={`group relative cursor-pointer overflow-hidden rounded-[2rem] border border-[#F3E9D2]/12 bg-[#13261F] text-left focus-visible:ring-2 focus-visible:ring-[#E85D3F] ${SPAN_CLASSES[item.span]}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="zoom-img h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1914]/90 via-[#0B1914]/20 to-transparent" />

              <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#F3E9D2]/20 bg-[#0B1914]/75 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#F3E9D2] uppercase backdrop-blur-md">
                  {item.styleTag}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F3E9D2]/20 bg-[#0B1914]/75 text-[#FAF8F5] opacity-80 backdrop-blur-md transition-all duration-200 group-hover:scale-105 group-hover:border-[#E85D3F] group-hover:bg-[#E85D3F] group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="font-serif text-base font-medium text-[#FAF8F5] sm:text-lg">
                  {item.title}
                </p>
                <p className="mt-0.5 hidden text-xs text-[#9DB2A8] sm:block">{item.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lookbook Lightbox */}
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
              className="fixed inset-0 bg-[#050C09]/90 backdrop-blur-lg"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-[2rem] border border-[#F3E9D2]/18 bg-[#13261F] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Cerrar galería ampliada"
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
                    {lightboxItem.caption} ·{' '}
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
