import { useMemo, useState } from 'react';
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

interface ExperienceAndBarbersSectionProps {
  onBookBarber: (barber: BarberItem) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const AMENITY_ICONS = [Scissors, Flame, Wind, Coffee, Droplets];

function BarberGalleryCard({
  barber,
  onBook,
}: {
  barber: BarberItem;
  onBook: (barber: BarberItem) => void;
}) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const { timeSlots, getSlotAvailability } = useBookingStore();
  const todayIso = useMemo(() => toLocalIsoDate(new Date()), []);

  const freeSlotsToday = timeSlots.filter(
    (slot) => getSlotAvailability(todayIso, barber.id, slot).status === 'available'
  );
  const liveAvailability =
    freeSlotsToday.length > 0 ? `${freeSlotsToday.length} turnos hoy` : 'Sin turnos hoy';

  return (
    <article className="group flex flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-[#0C121D]/90 p-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] backdrop-blur-xl transition-colors duration-300 hover:border-[#00E5FF]/50">
      <div className="relative aspect-[4/4.2] overflow-hidden rounded-[1.5rem] bg-[#05080E]">
        <img
          src={barber.gallery[activeImgIdx]}
          alt={`${barber.name} — ${barber.role}`}
          loading="lazy"
          className="zoom-img h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05080E]/75 via-transparent to-transparent" />

        <span className="absolute top-3.5 left-3.5 rounded-full border border-white/20 bg-[#05080E]/80 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#00E5FF] uppercase backdrop-blur-md">
          {barber.badgeLabel}
        </span>

        <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#05080E]/85 px-3 py-1 text-[11px] font-medium text-[#F8FAFC] backdrop-blur-md tabular-nums">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          {liveAvailability}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {barber.gallery.map((thumb, idx) => {
          const isSelected = activeImgIdx === idx;
          return (
            <button
              key={thumb}
              type="button"
              aria-pressed={isSelected}
              aria-label={`Ver foto ${idx + 1} de ${barber.name}`}
              onClick={() => setActiveImgIdx(idx)}
              className={`btn-press aspect-square cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
                isSelected
                  ? 'border-[#00E5FF] shadow-[0_0_0_2px_rgba(0,229,255,0.25)]'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img src={thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-serif text-2xl font-semibold text-[#F8FAFC]">{barber.name}</h3>
            <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#00E5FF] tabular-nums">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {freeSlotsToday[0] ?? 'Mañana'}
            </span>
          </div>
          <p className="mt-0.5 text-xs font-medium text-[#CBD5E1]">{barber.role}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{barber.bio}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {barber.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-[#05080E]/70 px-2.5 py-1 text-[11px] font-medium text-[#CBD5E1]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onBook(barber)}
          className="btn-press btn-cyber mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-bold text-[#05080E]"
        >
          <span>Reservar con {barber.name.split(' ')[0]}</span>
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
        {/* Part 1: Editorial Tech Studio Story */}
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <h2 className="font-serif text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-[#F8FAFC] sm:text-5xl">
              Cultura urbana y precisión{' '}
              <span className="italic text-[#00E5FF]">hasta la medianoche</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#94A3B8]">
              En <strong className="text-[#F8FAFC]">{GR_BUSINESS.brand}</strong> fusionamos la
              técnica clásica de navaja con una atmósfera futurista y tecnológica en el corazón de{' '}
              <strong className="text-[#F8FAFC]">El Viñedo, Valencia</strong>.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
              Abiertos de lunes a domingo desde las 9:00 a.m. hasta las 12:00 a.m., para que
              puedas agendar tu corte o arreglo de barba a tu ritmo, sin filas ni esperas.
            </p>

            <div className="mt-9 flex items-center gap-8 border-t border-white/12 pt-8">
              <div>
                <p className="font-serif text-4xl font-semibold text-[#F8FAFC] tabular-nums">
                  4.9
                </p>
                <p className="mt-1 text-xs font-medium text-[#94A3B8]">Calificación en Valencia</p>
              </div>
              <div className="h-14 w-px bg-white/15" aria-hidden="true" />
              <div>
                <p className="font-serif text-4xl font-semibold text-[#00E5FF] tabular-nums">
                  15h
                </p>
                <p className="mt-1 text-xs font-medium text-[#94A3B8]">Horario continuo diario</p>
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
            <div className="group mt-10 overflow-hidden rounded-[2rem] border border-white/15 bg-[#0C121D] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=900&q=85"
                alt="Estaciones de GR Studios Barbería"
                loading="lazy"
                className="zoom-img aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="group overflow-hidden rounded-[2rem] border border-white/15 bg-[#0C121D] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85"
                alt="Herramientas profesionales GR Studios"
                loading="lazy"
                className="zoom-img aspect-[3/4] w-full object-cover"
              />
            </div>

            <div className="glass-panel absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium whitespace-nowrap text-[#F8FAFC] shadow-xl">
              <MapPin className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
              <span>C.C. Caissa · Av. 106, El Viñedo</span>
            </div>
          </motion.div>
        </div>

        {/* Part 2: Expert Barbers */}
        <div id="barberos" className="scroll-mt-24">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#F8FAFC] sm:text-5xl">
                Equipo de{' '}
                <span className="italic text-[#00E5FF]">Expert Barbers</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#94A3B8]">
              Explora los trabajos de cada barbero con sus miniaturas y agenda directamente en su
              calendario mensual.
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {BARBERS.map((barber) => (
              <BarberGalleryCard key={barber.id} barber={barber} onBook={onBookBarber} />
            ))}
          </div>
        </div>

        {/* Part 3: 5-column Amenity Strip */}
        <div>
          <div className="mb-8 flex items-center justify-between">
            <h3 className="font-serif text-2xl font-semibold text-[#F8FAFC] sm:text-3xl">
              Incluido en tu visita
            </h3>
            <span className="hidden items-center gap-1.5 font-mono text-xs text-[#00E5FF] sm:inline-flex">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GR LAB STANDARD</span>
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {AMENITIES.map((amenity, idx) => {
              const Icon = AMENITY_ICONS[idx % AMENITY_ICONS.length];
              return (
                <div
                  key={amenity.id}
                  className="group rounded-[2rem] border border-white/10 bg-[#0C121D]/80 p-6 transition-colors duration-300 hover:border-[#00E5FF]/45"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00E5FF]/12 text-[#00E5FF] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#00E5FF] group-hover:text-[#05080E]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="mt-5 font-serif text-xl font-semibold text-[#F8FAFC]">
                    {amenity.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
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
