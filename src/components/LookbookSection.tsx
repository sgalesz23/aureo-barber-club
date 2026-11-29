import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { LOOKBOOK_ITEMS, type LookbookItem } from '../data/grStudiosData';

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
      className="relative z-10 border-t border-white/10 bg-[#080D16]/85 px-4 py-24 sm:px-8 sm:py-32"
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
            <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#F8FAFC] sm:text-5xl">
              Lookbook · <span className="italic text-[#00E5FF]">GR Studios</span>
            </h2>
          </div>
          <p className="font-mono text-xs font-medium tracking-wider text-[#94A3B8] uppercase">
            Toca cualquier fotografía para ampliarla
          </p>
        </motion.div>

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
              className={`group relative cursor-pointer overflow-hidden rounded-[2rem] border border-white/12 bg-[#0C121D] text-left focus-visible:ring-2 focus-visible:ring-[#00E5FF] ${SPAN_CLASSES[item.span]}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="zoom-img h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05080E]/92 via-[#05080E]/20 to-transparent" />

              <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                <span className="rounded-full border border-white/20 bg-[#05080E]/80 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#00E5FF] uppercase backdrop-blur-md">
                  {item.styleTag}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#05080E]/80 text-[#F8FAFC] opacity-80 backdrop-blur-md transition-all duration-200 group-hover:scale-105 group-hover:border-[#00E5FF] group-hover:bg-[#00E5FF] group-hover:text-[#05080E] group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="font-serif text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                  {item.title}
                </p>
                <p className="mt-0.5 hidden text-xs text-[#94A3B8] sm:block">{item.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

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
              className="fixed inset-0 bg-[#020408]/92 backdrop-blur-lg"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-[2rem] border border-white/18 bg-[#0C121D] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Cerrar galería ampliada"
                className="btn-press absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#05080E]/85 text-[#F8FAFC] backdrop-blur-md hover:border-[#00E5FF] hover:bg-[#00E5FF] hover:text-[#05080E]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden bg-[#05080E]">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                <div>
                  <span className="inline-block rounded-full bg-[#00E5FF]/15 px-3 py-1 font-mono text-xs font-semibold text-[#00E5FF]">
                    {lightboxItem.styleTag}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F8FAFC]">
                    {lightboxItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#94A3B8]">
                    {lightboxItem.caption} ·{' '}
                    <span className="text-[#F8FAFC]">{lightboxItem.barber}</span>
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
                    className="btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#05080E] text-[#F8FAFC] hover:border-[#00E5FF]"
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
                    className="btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#05080E] text-[#F8FAFC] hover:border-[#00E5FF]"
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
