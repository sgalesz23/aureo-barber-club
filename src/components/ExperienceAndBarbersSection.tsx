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
import { AMENITIES, BARBERS, getUpcomingDates, type BarberItem } from '../data/aureoData';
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
  const todayIso = useMemo(() => getUpcomingDates(1)[0].iso, []);

  const freeSlotsToday = timeSlots.filter(
    (slot) => getSlotAvailability(todayIso, barber.id, slot).status === 'available'
  );
  const liveAvailability =
    freeSlotsToday.length > 0 ? `${freeSlotsToday.length} turnos hoy` : 'Sin turnos hoy';

  return (
    <article className="group flex flex-col overflow-hidden rounded-[2rem] border border-[#F3E9D2]/12 bg-[#13261F]/85 p-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-colors duration-300 hover:border-[#E85D3F]/45">
      {/* Main showcase image with top-left and top-right pills */}
      <div className="relative aspect-[4/4.2] overflow-hidden rounded-[1.5rem] bg-[#0B1914]">
        <img
          src={barber.gallery[activeImgIdx]}
          alt={`${barber.name} — ${barber.role}`}
          loading="lazy"
          className="zoom-img h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1914]/70 via-transparent to-transparent" />

        <span className="absolute top-3.5 left-3.5 rounded-full border border-[#F3E9D2]/20 bg-[#0B1914]/75 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#F3E9D2] uppercase backdrop-blur-md">
          {barber.badgeLabel}
        </span>

        <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#F3E9D2]/20 bg-[#0B1914]/80 px-3 py-1 text-[11px] font-medium text-[#FAF8F5] backdrop-blur-md tabular-nums">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
          {liveAvailability}
        </span>
      </div>

      {/* Interactive square thumbnail switcher (inspired by reference room cards) */}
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
                  ? 'border-[#E85D3F] shadow-[0_0_0_2px_rgba(232,93,63,0.25)]'
                  : 'border-transparent opacity-65 hover:opacity-100'
              }`}
            >
              <img src={thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          );
        })}
      </div>

      {/* Details */}
      <div className="mt-5 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-serif text-2xl font-semibold text-[#FAF8F5]">{barber.name}</h3>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#E85D3F] tabular-nums">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Próx. {freeSlotsToday[0] ?? 'Mañana'}
            </span>
          </div>
          <p className="mt-0.5 text-xs font-medium text-[#F3E9D2]">{barber.role}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#9DB2A8]">{barber.bio}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {barber.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#F3E9D2]/12 bg-[#0B1914]/65 px-2.5 py-1 text-[11px] font-medium text-[#F3E9D2]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onBook(barber)}
          className="btn-press btn-terracotta mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold text-[#FAF8F5]"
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
        {/* Part 1: Editorial Story (2-column split with overlapping photos) */}
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <h2 className="font-serif text-3xl leading-[1.12] font-light tracking-[-0.02em] text-[#FAF8F5] sm:text-5xl">
              Un oasis de precisión y calma{' '}
              <span className="italic font-normal text-[#E85D3F]">en el corazón de Polanco</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#9DB2A8]">
              En AUREO Barber Club transformamos un hábito cotidiano en un momento de desconexión.
              Cada estación está equipada con herramientas japonesas, sillones artesanales y
              productos botánicos pensados para cuidar el cabello y la piel sin prisas.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#9DB2A8]">
              Desde un degradado milimétrico hasta una sesión de vapor de ozono y navaja libre,
              trabajamos con agenda puntual para dedicarte atención real de principio a fin.
            </p>

            {/* 2-stat row separated by vertical divider */}
            <div className="mt-9 flex items-center gap-8 border-t border-[#F3E9D2]/12 pt-8">
              <div>
                <p className="font-serif text-4xl font-semibold text-[#FAF8F5] tabular-nums">
                  4.9
                </p>
                <p className="mt-1 text-xs font-medium text-[#9DB2A8]">Calificación de clientes</p>
              </div>
              <div className="h-14 w-px bg-[#F3E9D2]/15" aria-hidden="true" />
              <div>
                <p className="font-serif text-4xl font-semibold text-[#E85D3F] tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-xs font-medium text-[#9DB2A8]">Atención de autor</p>
              </div>
            </div>
          </motion.div>

          {/* Overlapping Dual Photo Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="relative grid grid-cols-2 gap-4 sm:gap-6"
          >
            <div className="group mt-10 overflow-hidden rounded-[2rem] border border-[#F3E9D2]/15 bg-[#13261F] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=900&q=85"
                alt="Estaciones de cuero y madera en AUREO"
                loading="lazy"
                className="zoom-img aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="group overflow-hidden rounded-[2rem] border border-[#F3E9D2]/15 bg-[#13261F] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85"
                alt="Herramientas de acero forjado"
                loading="lazy"
                className="zoom-img aspect-[3/4] w-full object-cover"
              />
            </div>

            <div className="glass-panel absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium whitespace-nowrap text-[#F3E9D2] shadow-xl">
              <MapPin className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
              <span>Av. Presidente Masaryk 418 · Valet incluido</span>
            </div>
          </motion.div>
        </div>

        {/* Part 2: Master Barbers with Interactive Thumbnail Switchers */}
        <div id="barberos" className="scroll-mt-24">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-serif text-3xl font-light tracking-[-0.02em] text-[#FAF8F5] sm:text-5xl">
                Entre tijera, navaja{' '}
                <span className="italic font-normal text-[#F3E9D2]">y tu estilo personal</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#9DB2A8]">
              Conoce a nuestros tres Master Barbers, explora sus trabajos y agenda directamente el
              turno que mejor se adapte a tu horario.
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {BARBERS.map((barber) => (
              <BarberGalleryCard key={barber.id} barber={barber} onBook={onBookBarber} />
            ))}
          </div>
        </div>

        {/* Part 3: 5-column Amenity Strip (inspired by "Todas las habitaciones incluyen") */}
        <div>
          <div className="mb-8 flex items-center justify-between">
            <h3 className="font-serif text-2xl font-light text-[#FAF8F5] sm:text-3xl">
              Todas las citas incluyen
            </h3>
            <span className="hidden items-center gap-1.5 text-xs text-[#F3E9D2] sm:inline-flex">
              <Sparkles className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
              <span>Estándar AUREO</span>
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {AMENITIES.map((amenity, idx) => {
              const Icon = AMENITY_ICONS[idx % AMENITY_ICONS.length];
              return (
                <div
                  key={amenity.id}
                  className="group rounded-[2rem] border border-[#F3E9D2]/12 bg-[#13261F]/70 p-6 transition-colors duration-300 hover:border-[#E85D3F]/45"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E85D3F]/15 text-[#E85D3F] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#E85D3F] group-hover:text-[#FAF8F5]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="mt-5 font-serif text-lg font-medium text-[#FAF8F5]">
                    {amenity.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#9DB2A8]">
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
