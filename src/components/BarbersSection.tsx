import { useMemo, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Calendar, Clock, Sparkles } from 'lucide-react';
import { BARBERS, getUpcomingDates, type BarberItem } from '../data/aureoData';
import { useBookingStore } from '../context/BookingContext';

interface BarbersSectionProps {
  onBookBarber: (barber: BarberItem) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function TiltBarberCard({
  barber,
  index,
  onBook,
}: {
  barber: BarberItem;
  index: number;
  onBook: (barber: BarberItem) => void;
}) {
  const { timeSlots, getSlotAvailability } = useBookingStore();
  const todayIso = useMemo(() => getUpcomingDates(1)[0].iso, []);
  const freeSlotsToday = timeSlots.filter(
    (slot) => getSlotAvailability(todayIso, barber.id, slot).status === 'available'
  );
  const liveAvailability =
    freeSlotsToday.length > 0 ? `${freeSlotsToday.length} turnos hoy` : 'Sin turnos hoy';
  const nextSlot = freeSlotsToday[0] ?? 'Mañana';

  const cardRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 220, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 220, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: EASE_OUT }}
      style={{ perspective: 1100 }}
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group relative overflow-hidden rounded-[2rem] border border-[#F3E9D2]/12 bg-[#13261F]/85 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors duration-300 hover:border-[#E85D3F]/50"
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-[#0B1914]">
          <img
            src={barber.image}
            alt={`${barber.name}, ${barber.role}`}
            loading="lazy"
            className="h-full w-full object-cover object-top contrast-110 saturate-90 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-106"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1914] via-[#0B1914]/45 to-transparent" />

          {/* Live availability badge */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-[#F3E9D2]/20 bg-[#0B1914]/80 px-3 py-1.5 text-xs font-medium text-[#F3E9D2] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E85D3F]" />
            <span className="tabular-nums">{liveAvailability}</span>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E85D3F] uppercase">
              {barber.role}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#FAF8F5]">
              {barber.name}
            </h3>

            <div className="mt-3 space-y-2.5 border-t border-[#F3E9D2]/15 pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#F3E9D2]">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                  {barber.experience}
                </span>
                <span className="inline-flex items-center gap-1 text-[#9DB2A8] tabular-nums">
                  <Clock className="h-3 w-3 text-[#F3E9D2]" aria-hidden="true" />
                  Próx. {nextSlot}
                </span>
              </div>

              <p className="text-xs leading-relaxed text-[#9DB2A8]">{barber.specialty}</p>

              <button
                type="button"
                onClick={() => onBook(barber)}
                className="group/btn btn-press terracotta-glow mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E85D3F] px-4 py-3 text-xs font-semibold text-[#FAF8F5] hover:bg-[#F47458]"
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reservar con {barber.name.split(' ')[0]}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function BarbersSection({ onBookBarber }: BarbersSectionProps) {
  return (
    <section
      id="barberos"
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
            Master Barbers
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9DB2A8]">
            Especialistas en sastrería capilar, fades limpios y rituales de navaja. Consulta su
            disponibilidad del día y agenda directo con tu barbero.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {BARBERS.map((barber, index) => (
            <TiltBarberCard
              key={barber.id}
              barber={barber}
              index={index}
              onBook={onBookBarber}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
