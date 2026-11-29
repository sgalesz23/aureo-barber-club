import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Calendar, ChevronDown, MapPin, MessageCircle, Star } from 'lucide-react';
import { BARBERS, GR_BUSINESS, MARQUEE_ITEMS, toLocalIsoDate } from '../data/grStudiosData';
import { useBookingStore } from '../context/BookingContext';
import { GrLogoBadge } from './GrLogoBadge';

interface HeroProps {
  onOpenBooking: () => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Hero({ onOpenBooking }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { getDayAvailableCount } = useBookingStore();
  const todayIso = toLocalIsoDate(new Date());
  const totalSlotsToday = BARBERS.reduce(
    (sum, b) => sum + getDayAvailableCount(todayIso, b.id),
    0
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#070707]"
    >
      {/* Full-bleed luxury monochrome barbershop photograph */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute -inset-[8%] z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1920&q=85"
          alt=""
          className="h-full w-full object-cover object-center grayscale brightness-[0.45] contrast-125"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#070707]/85 via-[#070707]/50 to-[#070707]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_20%_55%,rgba(7,7,7,0.92)_0%,transparent_68%)]"
      />
      <div aria-hidden="true" className="noise-bg pointer-events-none absolute inset-0 z-0 opacity-80" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-32 pb-14 sm:px-8 lg:pt-36 lg:pb-16">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="mb-5 inline-flex flex-wrap items-center gap-3 rounded-full border border-[#D4AF37]/40 bg-[#121214]/90 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#FFFFFF]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#10B981]" />
                {GR_BUSINESS.liveBadge}
              </span>
              <span className="text-white/25">|</span>
              <span className="font-mono text-[11px] text-[#D4AF37]">{GR_BUSINESS.handle}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
              className="font-serif text-[2.8rem] leading-[1.02] font-semibold tracking-[-0.02em] text-balance text-[#FFFFFF] sm:text-6xl lg:text-[4.9rem]"
            >
              GR Studios <span className="italic text-[#D4AF37]">Barbería</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#E4E4E7] sm:text-lg"
            >
              {GR_BUSINESS.concept} Atención exclusiva todos los días hasta la medianoche en{' '}
              <span className="font-semibold text-[#D4AF37]">El Viñedo, Valencia</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onOpenBooking}
                className="group btn-press btn-gold relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full px-7 py-4 text-sm font-bold text-[#070707]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <Calendar className="relative z-10 h-4 w-4" aria-hidden="true" />
                <span className="relative z-10">Agendar en Calendario</span>
                <ArrowRight
                  className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <a
                href={GR_BUSINESS.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-press glass-panel inline-flex items-center gap-2.5 rounded-full px-6 py-4 text-sm font-semibold text-[#FFFFFF] hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>WhatsApp Directo</span>
              </a>
            </motion.div>
          </div>

          {/* Right: Luxury Booking Card with Official Logo Emblem */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.25, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative overflow-hidden rounded-[2rem] border border-[#D4AF37]/30 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-center gap-4">
                  <GrLogoBadge size="md" />
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.22em] text-[#D4AF37] uppercase">
                      Club de Barbería · {GR_BUSINESS.est}
                    </span>
                    <h2 className="mt-0.5 font-serif text-xl font-semibold text-[#FFFFFF]">
                      GR Studios Valencia
                    </h2>
                    <p className="text-xs text-[#A1A1AA]">El Viñedo · C.C. Caissa</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-2 text-center">
                  <span className="block font-serif text-xl font-bold text-[#D4AF37] tabular-nums">
                    4.9
                  </span>
                  <div className="mt-0.5 flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-2.5 w-2.5 fill-[#D4AF37] text-[#D4AF37]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl border border-white/10 bg-[#070707]/85 p-3.5">
                  <span className="block font-mono text-[10px] text-[#A1A1AA] uppercase">
                    Horario Diario
                  </span>
                  <span className="mt-1 block font-semibold text-[#FFFFFF] tabular-nums">
                    9:00 AM – 12:00 AM
                  </span>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#070707]/85 p-3.5">
                  <span className="block font-mono text-[10px] text-[#A1A1AA] uppercase">
                    Disponibilidad Hoy
                  </span>
                  <span className="mt-1 block font-semibold text-[#D4AF37] tabular-nums">
                    {totalSlotsToday} bloques libres
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-dashed border-[#D4AF37]/30 bg-[#070707]/70 px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#E4E4E7]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  Av. 106, C.C. Caissa · Valencia
                </span>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="cursor-pointer font-mono text-[11px] font-semibold text-[#D4AF37] hover:underline"
                >
                  RESERVAR →
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 hidden justify-center lg:flex">
          <a
            href="#experiencia"
            aria-label="Explorar GR Studios"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#070707]/70 px-4 py-1.5 font-mono text-[10px] font-semibold tracking-[0.26em] text-[#E4E4E7] uppercase backdrop-blur-md transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            <span>Explorar</span>
            <ChevronDown className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Marquee Divider Strip */}
      <div className="marquee-wrapper relative z-10 overflow-hidden border-y border-[#D4AF37]/20 bg-[#121214]/95 py-3.5 backdrop-blur-md">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${dup}-${item}`} className="flex items-center">
                  <span className="px-6 font-mono text-xs font-semibold tracking-[0.24em] text-[#FFFFFF] sm:text-sm">
                    {item}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" aria-hidden="true" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
