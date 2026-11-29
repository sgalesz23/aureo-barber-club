import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2, Clock, Lock, Sparkles } from 'lucide-react';
import { BARBERS, SERVICES, getUpcomingDates, type BarberItem, type ServiceItem } from '../data/aureoData';
import { useBookingStore } from '../context/BookingContext';
import { SpotlightCard } from './SpotlightCard';

interface LiveCalendarSectionProps {
  onSelectSlotToBook: (payload: {
    service: ServiceItem;
    barber: BarberItem;
    dateIso: string;
    timeSlot: string;
  }) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function LiveCalendarSection({ onSelectSlotToBook }: LiveCalendarSectionProps) {
  const dates = useMemo(() => getUpcomingDates(14), []);
  const { timeSlots, getSlotAvailability, getDayAvailableCount } = useBookingStore();

  const [selectedBarber, setSelectedBarber] = useState<BarberItem>(BARBERS[0]);
  const [selectedService, setSelectedService] = useState<ServiceItem>(SERVICES[0]);
  const [selectedDate, setSelectedDate] = useState<string>(dates[0].iso);

  const availableTodayCount = getDayAvailableCount(selectedDate, selectedBarber.id);

  return (
    <section id="agenda" className="relative z-10 border-t border-[#F3E9D2]/10 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#FAF8F5] sm:text-5xl">
              Agenda &amp; Disponibilidad en Vivo
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9DB2A8]">
              Consulta el calendario en tiempo real, verifica qué bloques horarios están libres u
              ocupados con tu barbero y reserva tu lugar al instante.
            </p>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-4 rounded-full border border-[#F3E9D2]/12 bg-[#13261F]/80 px-5 py-2.5 text-xs backdrop-blur-md">
            <span className="inline-flex items-center gap-2 text-[#FAF8F5]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
              Disponible
            </span>
            <span className="inline-flex items-center gap-2 text-[#9DB2A8]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E85D3F]" />
              Ocupado
            </span>
            <span className="inline-flex items-center gap-2 text-[#9DB2A8]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F3E9D2]/30" />
              Bloqueado
            </span>
          </div>
        </motion.div>

        <SpotlightCard className="mt-12 p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left column: Barber & Service Selector */}
            <div className="space-y-6 lg:col-span-4">
              <div>
                <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#F3E9D2] uppercase">
                  1. Elige tu Master Barber
                </p>
                <div className="space-y-2.5">
                  {BARBERS.map((barber) => {
                    const active = selectedBarber.id === barber.id;
                    const count = getDayAvailableCount(selectedDate, barber.id);
                    return (
                      <button
                        key={barber.id}
                        type="button"
                        onClick={() => setSelectedBarber(barber)}
                        className={`btn-press flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3 text-left transition-colors ${
                          active
                            ? 'border-[#E85D3F] bg-[#E85D3F]/15'
                            : 'border-[#F3E9D2]/10 bg-[#0B1914]/55 hover:border-[#F3E9D2]/30'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={barber.image}
                            alt={barber.name}
                            className="h-11 w-11 rounded-full object-cover object-top"
                          />
                          <div>
                            <p className="font-serif text-sm font-semibold text-[#FAF8F5]">
                              {barber.name}
                            </p>
                            <p className="text-[11px] text-[#9DB2A8]">{barber.role}</p>
                          </div>
                        </div>
                        <span className="rounded-full bg-[#13261F] px-2.5 py-1 text-[11px] font-medium text-[#F3E9D2] tabular-nums">
                          {count} libres
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="calendar-service-select"
                  className="mb-2.5 block text-xs font-semibold tracking-[0.16em] text-[#F3E9D2] uppercase"
                >
                  2. Servicio deseado
                </label>
                <select
                  id="calendar-service-select"
                  value={selectedService.id}
                  onChange={(e) => {
                    const found = SERVICES.find((s) => s.id === e.target.value);
                    if (found) setSelectedService(found);
                  }}
                  className="w-full cursor-pointer rounded-2xl border border-[#F3E9D2]/15 bg-[#0B1914]/80 px-4 py-3 text-sm text-[#FAF8F5] focus:border-[#E85D3F] focus:outline-none"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — ${s.price} ({s.duration})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Right column: 14-day Calendar Strip + Time Blocks Grid */}
            <div className="space-y-6 lg:col-span-8">
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#F3E9D2] uppercase">
                    <Calendar className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                    <span>3. Calendario (próximos 14 días)</span>
                  </p>
                  <span className="text-xs text-[#9DB2A8] tabular-nums">
                    {availableTodayCount} bloques disponibles con {selectedBarber.name.split(' ')[0]}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                  {dates.map((d) => {
                    const active = selectedDate === d.iso;
                    const freeCount = getDayAvailableCount(d.iso, selectedBarber.id);
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setSelectedDate(d.iso)}
                        className={`btn-press cursor-pointer rounded-2xl border px-2 py-2.5 text-center transition-colors ${
                          active
                            ? 'border-[#E85D3F] bg-[#E85D3F] text-[#FAF8F5] shadow-[0_6px_20px_rgba(232,93,63,0.35)]'
                            : 'border-[#F3E9D2]/12 bg-[#0B1914]/60 text-[#FAF8F5] hover:border-[#F3E9D2]/35'
                        }`}
                      >
                        <span className="block text-[10px] font-medium opacity-85">
                          {d.dayName}
                        </span>
                        <span className="mt-0.5 block font-serif text-lg font-semibold tabular-nums">
                          {d.dayNum}
                        </span>
                        <span className="block text-[10px] uppercase opacity-75">{d.month}</span>
                        <span
                          className={`mt-1 inline-block rounded-full px-1.5 py-0.5 text-[9px] font-semibold tabular-nums ${
                            active
                              ? 'bg-[#0B1914]/25 text-[#FAF8F5]'
                              : freeCount > 0
                                ? 'bg-[#34D399]/15 text-[#34D399]'
                                : 'bg-[#E85D3F]/15 text-[#E85D3F]'
                          }`}
                        >
                          {freeCount > 0 ? `${freeCount} lib` : 'Lleno'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Blocks Grid */}
              <div>
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#F3E9D2] uppercase">
                  <Clock className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                  <span>4. Bloques de horario</span>
                </p>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {timeSlots.map((slot) => {
                    const info = getSlotAvailability(selectedDate, selectedBarber.id, slot);
                    const isAvailable = info.status === 'available';
                    const isBooked = info.status === 'booked';

                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={!isAvailable}
                        onClick={() =>
                          onSelectSlotToBook({
                            service: selectedService,
                            barber: selectedBarber,
                            dateIso: selectedDate,
                            timeSlot: slot,
                          })
                        }
                        className={`group flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                          isAvailable
                            ? 'btn-press cursor-pointer border-[#F3E9D2]/15 bg-[#0B1914]/70 hover:border-[#E85D3F] hover:bg-[#E85D3F]/15'
                            : isBooked
                              ? 'cursor-not-allowed border-[#E85D3F]/25 bg-[#E85D3F]/8 opacity-75'
                              : 'cursor-not-allowed border-[#F3E9D2]/8 bg-[#0B1914]/35 opacity-55'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-lg font-semibold text-[#FAF8F5] tabular-nums">
                            {slot}
                          </span>
                          {isAvailable ? (
                            <CheckCircle2
                              className="h-4 w-4 text-[#34D399] transition-transform duration-200 group-hover:scale-110"
                              aria-hidden="true"
                            />
                          ) : (
                            <Lock
                              className={`h-3.5 w-3.5 ${isBooked ? 'text-[#E85D3F]' : 'text-[#9DB2A8]'}`}
                              aria-hidden="true"
                            />
                          )}
                        </div>

                        <span
                          className={`mt-2 inline-flex items-center gap-1 text-[11px] font-medium ${
                            isAvailable
                              ? 'text-[#34D399] group-hover:text-[#FAF8F5]'
                              : isBooked
                                ? 'text-[#E85D3F]'
                                : 'text-[#9DB2A8]'
                          }`}
                        >
                          {isAvailable ? (
                            <>
                              <Sparkles className="h-3 w-3" aria-hidden="true" />
                              <span>Disponible · Reservar</span>
                            </>
                          ) : isBooked ? (
                            'Ocupado'
                          ) : (
                            'Bloqueado'
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
