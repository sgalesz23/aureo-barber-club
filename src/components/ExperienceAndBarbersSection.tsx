import { useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Clock,
  Coffee,
  Droplets,
  Flame,
  MapPin,
  Scissors,
  Sparkles,
  Wind,
} from 'lucide-react';
import { AMENITIES, BARBERS, GR_BUSINESS, toLocalIsoDate, type BarberItem } from '../data/grStudiosData';
import { useBookingStore } from '../context/BookingContext';
import { BarberAvatarArt } from './BarberAvatarArt';

interface ExperienceAndBarbersSectionProps {
  onBookBarber: (barber: BarberItem) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const AMENITY_ICONS = [Scissors, Flame, Wind, Coffee, Droplets];

function BarberProfileCard({
  barber,
  onBook,
}: {
  barber: BarberItem;
  onBook: (barber: BarberItem) => void;
}) {
  const { timeSlots, getSlotAvailability } = useBookingStore();
  const todayIso = useMemo(() => toLocalIsoDate(new Date()), []);

  const freeSlotsToday = timeSlots.filter(
    (slot) => getSlotAvailability(todayIso, barber.id, slot).status === 'available'
  );
  const liveAvailability =
    freeSlotsToday.length > 0 ? `${freeSlotsToday.length} turnos hoy` : 'Sin turnos hoy';

  return (
    <article className="group flex flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-[#121214]/95 p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-colors duration-300 hover:border-[#D4AF37]/55">
      <div className="relative aspect-[4/3.4] overflow-hidden rounded-[1.5rem] border border-[#D4AF37]/25 bg-[#070707]">
        <BarberAvatarArt barberId={barber.id} name={barber.name} variant="card" />

        <span className="absolute top-3.5 left-3.5 rounded-full border border-[#D4AF37]/40 bg-[#070707]/85 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#D4AF37] uppercase backdrop-blur-md">
          {barber.badgeLabel}
        </span>

        <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#070707]/85 px-3 py-1 text-[11px] font-medium text-[#FFFFFF] backdrop-blur-md tabular-nums">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          {liveAvailability}
        </span>
      </div>

      <div className="mt-6 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-serif text-3xl font-semibold text-[#FFFFFF]">{barber.name}</h3>
            <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#D4AF37] tabular-nums">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {freeSlotsToday[0] ?? 'Mañana'}
            </span>
          </div>
          <p className="mt-1 text-xs font-medium tracking-wider text-[#D4AF37] uppercase">
            {barber.role}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{barber.bio}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {barber.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/12 bg-[#070707] px-3 py-1 text-[11px] font-medium text-[#E4E4E7]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onBook(barber)}
          className="btn-press btn-gold mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-bold text-[#070707]"
        >
          <span>Reservar con {barber.name}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function ExperienceAndBarbersSection({ onBookBarber }: ExperienceAndBarbersSectionProps) {
  return (
    <section id="experiencia" className="relative z-10 px-4 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl space-y-28">
        {/* Part 1: Luxury Barber Story */}
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <h2 className="font-serif text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-[#FFFFFF] sm:text-5xl">
              Excelencia, estilo y lujo{' '}
              <span className="italic text-[#D4AF37]">en cada detalle</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#A1A1AA]">
              En <strong className="text-[#FFFFFF]">{GR_BUSINESS.brand}</strong> elevamos la
              barbería clásica en el corazón de{' '}
              <strong className="text-[#FFFFFF]">El Viñedo, Valencia</strong>. Un espacio pensado
              para el caballero que valora la precisión, el trato de primera y la comodidad.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
              Trabajamos de lunes a domingo desde las 9:00 a.m. hasta las 12:00 a.m., con agenda
              directa en calendario para que llegues directo a tu silla sin esperar.
            </p>

            <div className="mt-9 flex items-center gap-8 border-t border-white/12 pt-8">
              <div>
                <p className="font-serif text-4xl font-semibold text-[#FFFFFF] tabular-nums">
                  4.9
                </p>
                <p className="mt-1 text-xs font-medium text-[#A1A1AA]">Calificación en Valencia</p>
              </div>
              <div className="h-14 w-px bg-white/15" aria-hidden="true" />
              <div>
                <p className="font-serif text-4xl font-semibold text-[#D4AF37] tabular-nums">
                  15h
                </p>
                <p className="mt-1 text-xs font-medium text-[#A1A1AA]">Horario continuo diario</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="relative grid grid-cols-2 gap-4 sm:gap-6"
          >
            <div className="group mt-10 overflow-hidden rounded-[2rem] border border-white/15 bg-[#121214] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=900&q=85"
                alt="Estaciones de GR Studios Barbería"
                loading="lazy"
                className="zoom-img aspect-[3/4] w-full object-cover grayscale contrast-115"
              />
            </div>
            <div className="group overflow-hidden rounded-[2rem] border border-white/15 bg-[#121214] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85"
                alt="Herramientas de autor GR Studios"
                loading="lazy"
                className="zoom-img aspect-[3/4] w-full object-cover grayscale contrast-115"
              />
            </div>

            <div className="glass-panel absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#D4AF37]/30 px-5 py-2.5 text-xs font-medium whitespace-nowrap text-[#FFFFFF] shadow-xl">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>C.C. Caissa · Av. 106, El Viñedo</span>
            </div>
          </motion.div>
        </div>

        {/* Part 2: 2 Master Barbers Centered Grid */}
        <div id="barberos" className="scroll-mt-24">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#FFFFFF] sm:text-5xl">
                Nuestros <span className="italic text-[#D4AF37]">Barberos</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
              Selecciona a tu barbero de preferencia y agenda directamente en nuestro calendario
              mensual.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
            {BARBERS.map((barber) => (
              <BarberProfileCard key={barber.id} barber={barber} onBook={onBookBarber} />
            ))}
          </div>
        </div>

        {/* Part 3: 5-column Amenity Strip */}
        <div>
          <div className="mb-8 flex items-center justify-between">
            <h3 className="font-serif text-2xl font-semibold text-[#FFFFFF] sm:text-3xl">
              Incluido en tu visita
            </h3>
            <span className="hidden items-center gap-1.5 font-mono text-xs text-[#D4AF37] sm:inline-flex">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>SELLO GR STUDIOS</span>
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {AMENITIES.map((amenity, idx) => {
              const Icon = AMENITY_ICONS[idx % AMENITY_ICONS.length];
              return (
                <div
                  key={amenity.id}
                  className="group rounded-[2rem] border border-white/10 bg-[#121214]/90 p-6 transition-colors duration-300 hover:border-[#D4AF37]/50"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#D4AF37] group-hover:text-[#070707]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="mt-5 font-serif text-xl font-semibold text-[#FFFFFF]">
                    {amenity.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {amenity.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
