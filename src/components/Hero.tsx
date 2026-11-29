import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowRight, Clock, Sparkles } from 'lucide-react';
import { MARQUEE_ITEMS } from '../data/aureoData';

interface HeroProps {
  onOpenBooking: () => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const LINE_ONE = ['Precisión', 'en', 'cada', 'corte.'];
const LINE_TWO = ['Ritual', 'en', 'cada', 'visita.'];

export function Hero({ onOpenBooking }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // Smooth mouse parallax driven by MotionValues (zero re-renders)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const imgX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const imgY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const cardX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const cardY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  // Subtle scroll parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollBgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 py-10 lg:grid-cols-12 lg:py-16">
        {/* Left: Kinetic headline + CTAs */}
        <div className="lg:col-span-7">
          <h1 className="font-serif text-4xl leading-[1.06] font-semibold tracking-[-0.025em] text-balance text-[#FAF8F5] sm:text-6xl lg:text-[4.35rem]">
            <span className="block">
              {LINE_ONE.map((word, idx) => (
                <motion.span
                  key={`l1-${word}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.52, delay: idx * 0.06, ease: EASE_OUT }}
                  className="mr-[0.28em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="mt-1 block italic text-[#E85D3F]">
              {LINE_TWO.map((word, idx) => (
                <motion.span
                  key={`l2-${word}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.52,
                    delay: 0.24 + idx * 0.06,
                    ease: EASE_OUT,
                  }}
                  className="mr-[0.28em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45, ease: EASE_OUT }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#9DB2A8] sm:text-lg"
          >
            Sastrería capilar contemporánea en un refugio de verde bosque, vapor aromático y
            navaja clásica. Un espacio vivo diseñado para desacelerar y salir impecable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.55, ease: EASE_OUT }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onOpenBooking}
              className="group btn-press terracotta-glow relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full bg-[#E85D3F] px-8 py-4 text-sm font-semibold tracking-wide text-[#FAF8F5] shadow-[0_14px_34px_rgba(232,93,63,0.3)] hover:bg-[#F47458]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="relative z-10">Reservar mi Ritual</span>
              <ArrowDownRight
                className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <a
              href="#servicios"
              className="group btn-press inline-flex items-center gap-2 rounded-full border border-[#F3E9D2]/22 bg-[#13261F]/70 px-7 py-4 text-sm font-medium text-[#F3E9D2] backdrop-blur-md hover:border-[#F3E9D2]/50 hover:bg-[#13261F]"
            >
              <span>Ver Carta</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>

        {/* Right: Parallax editorial composition + floating live status card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE_OUT }}
          className="relative lg:col-span-5"
        >
          <motion.div
            style={{ x: imgX, y: imgY }}
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[#F3E9D2]/15 bg-[#13261F] shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
          >
            <motion.img
              style={{ y: scrollBgY }}
              src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=85"
              alt="Interior cálido y editorial de AUREO Barber Club"
              className="h-[115%] w-full object-cover contrast-110 saturate-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1914] via-[#0B1914]/20 to-transparent" />

            <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-[#F3E9D2]/20 bg-[#0B1914]/75 px-3.5 py-1.5 text-xs font-medium text-[#F3E9D2] backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#E85D3F]" />
              <span>Distrito Norte · Abierto Hoy</span>
            </div>
          </motion.div>

          {/* Floating interactive studio card */}
          <motion.div
            style={{ x: cardX, y: cardY }}
            className="mt-4 rounded-2xl border border-[#F3E9D2]/15 bg-[#13261F]/90 p-4 shadow-2xl backdrop-blur-xl sm:absolute sm:-bottom-5 sm:-left-8 sm:mt-0 sm:w-72"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#E85D3F]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Próximo turno libre</span>
                </p>
                <p className="mt-1 font-serif text-lg font-medium text-[#FAF8F5]">
                  Hoy · 16:30 hrs
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-[#9DB2A8]">
                  <Clock className="h-3 w-3 text-[#F3E9D2]" aria-hidden="true" />
                  <span>Con Mateo Vargas o Dante</span>
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenBooking}
                aria-label="Reservar próximo turno"
                className="btn-press flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E85D3F] text-[#FAF8F5] hover:bg-[#F47458]"
              >
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Infinite Marquee Strip at the base of the Hero */}
      <div className="marquee-wrapper relative z-10 mt-8 overflow-hidden border-y border-[#F3E9D2]/12 bg-[#13261F]/75 py-4 backdrop-blur-md">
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
