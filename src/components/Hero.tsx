import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Calendar, ChevronDown, Star } from 'lucide-react';
import { MARQUEE_ITEMS } from '../data/aureoData';

interface HeroProps {
  onOpenBooking: () => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Hero({ onOpenBooking }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#0B1914]"
    >
      {/* Full-bleed editorial photograph with oversized parallax frame */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute -inset-[8%] z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1920&q=85"
          alt=""
          className="h-full w-full object-cover object-center brightness-75 contrast-115 saturate-90"
        />
      </motion.div>

      {/* Vertical + radial left-biased forest gradient shade for crisp contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#0B1914]/75 via-[#0B1914]/45 to-[#0B1914]/95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_20%_60%,rgba(11,25,20,0.85)_0%,transparent_65%)]"
      />
      <div aria-hidden="true" className="noise-bg pointer-events-none absolute inset-0 z-0 opacity-80" />

      {/* Main Content Area (Left-aligned editorial headline + bottom-right floating rating card) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-36 pb-16 sm:px-8 lg:pb-20">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
              className="font-serif text-[2.6rem] leading-[1.03] font-light tracking-[-0.025em] text-balance text-[#FAF8F5] sm:text-6xl lg:text-[5rem]"
            >
              Precisión en cada corte.{' '}
              <span className="italic font-normal text-[#F3E9D2]">
                Carácter en cada detalle.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF8F5]/80 sm:text-lg"
            >
              Barbería contemporánea de autor en Polanco. Fusión de sastrería clásica a tijera,
              toalla caliente aromática y fades de precisión en un ambiente sereno.
            </motion.p>

            {/* Dual CTAs matching reference layout */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26, ease: EASE_OUT }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#paquetes"
                className="group btn-press btn-terracotta relative inline-flex items-center gap-2.5 overflow-hidden rounded-full px-7 py-4 text-sm font-semibold text-[#FAF8F5]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative z-10">Ver Paquetes</span>
                <ArrowRight
                  className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={onOpenBooking}
                className="btn-press glass-panel inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold text-[#F3E9D2] hover:border-[#E85D3F] hover:text-[#FAF8F5]"
              >
                <Calendar className="h-4 w-4 text-[#E85D3F]" aria-hidden="true" />
                <span>Reservar Cita</span>
              </button>
            </motion.div>
          </div>

          {/* Floating Rating Card (bottom-right) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: EASE_OUT }}
            className="glass-panel self-start rounded-3xl p-4 shadow-2xl lg:self-end"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E85D3F] font-serif text-lg font-semibold text-[#FAF8F5] tabular-nums">
                4.9
              </div>
              <div>
                <div className="flex items-center gap-1" aria-label="4.9 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-[#E85D3F] text-[#E85D3F]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs font-semibold text-[#FAF8F5]">
                  4.9/5 · Excelencia en Barbería
                </p>
                <p className="text-[11px] text-[#9DB2A8]">Precisión · Estilo · Hospitalidad</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Minimal Desktop Scroll Cue */}
        <div className="mt-10 hidden justify-center lg:flex">
          <a
            href="#experiencia"
            aria-label="Descubrir experiencia AUREO"
            className="inline-flex items-center gap-2 rounded-full border border-[#F3E9D2]/20 bg-[#0B1914]/50 px-4 py-1.5 text-[11px] font-semibold tracking-[0.26em] text-[#F3E9D2] uppercase backdrop-blur-md transition-colors hover:border-[#E85D3F]"
          >
            <span>Descubrir</span>
            <ChevronDown className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Marquee Divider Strip */}
      <div className="marquee-wrapper relative z-10 overflow-hidden border-y border-[#F3E9D2]/12 bg-[#13261F]/85 py-4 backdrop-blur-md">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${dup}-${item}`} className="flex items-center">
                  <span className="px-6 text-xs font-semibold tracking-[0.24em] text-[#F3E9D2] sm:text-sm">
                    {item}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E85D3F]" aria-hidden="true" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
