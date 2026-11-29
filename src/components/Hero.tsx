import { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ChevronDown } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Hero({ onOpenBooking }: HeroProps) {
  const ctaRef = useRef<HTMLButtonElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse' || !ctaRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    ctaRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handlePointerLeave = () => {
    if (!ctaRef.current) return;
    ctaRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#0A0A0A] px-6 pt-28 pb-20">
      {/* High-contrast editorial barbershop backdrop with dark vignette */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1920&q=85"
          alt=""
          className="h-full w-full object-cover object-center opacity-35 grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/85 via-[#0A0A0A]/65 to-[#0A0A0A]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,#0A0A0A_88%)]" />
        <div className="grain-overlay absolute inset-0" />
      </div>

      {/* Main editorial centerpiece: Lead -> Support -> Action */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="font-serif text-4xl leading-[1.08] font-semibold tracking-[-0.025em] text-balance text-[#F5F5F7] sm:text-6xl lg:text-[4.5rem]"
        >
          Precisión en cada corte.{' '}
          <span className="italic text-[#C6A87C]">Ritual en cada visita.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#8E8E93] sm:text-lg"
        >
          Barbería de autor donde la sastrería clásica, la navaja tradicional y las técnicas
          contemporáneas convergen en un refugio de calma y detalle.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.26, ease: EASE_OUT }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            ref={ctaRef}
            type="button"
            onClick={onOpenBooking}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="group btn-press relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full bg-[#C6A87C] px-8 py-4 text-sm font-semibold tracking-wide text-[#0A0A0A] shadow-[0_14px_34px_rgba(198,168,124,0.22)] transition-[transform,background-color,box-shadow] duration-200 hover:bg-[#D9C09A]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <span className="relative z-10">Reservar Cita</span>
            <ArrowDownRight
              className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          <a
            href="#servicios"
            className="btn-press inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#141414]/80 px-7 py-4 text-sm font-medium text-[#F5F5F7] backdrop-blur-sm hover:border-[#C6A87C]/50 hover:text-[#C6A87C]"
          >
            Explorar Menú
          </a>
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <motion.a
        href="#servicios"
        aria-label="Desplazar hacia servicios"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.45 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-[0.22em] text-[#8E8E93] uppercase transition-colors hover:text-[#C6A87C]"
      >
        <span>Descubrir</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4 text-[#C6A87C]" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
