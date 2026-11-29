import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BARBERS, SERVICES, getUpcomingDates } from '../data/aureoData';
import { type BookingRecord, useBookingStore } from '../context/BookingContext';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function LiveBookingSection() {
  const dates = useMemo(() => getUpcomingDates(14), []);
  const { timeSlots, getSlotAvailability, getDayAvailableCount, createBooking } =
    useBookingStore();

  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id);
  const [selectedBarberId, setSelectedBarberId] = useState(BARBERS[0].id);
  const [selectedDate, setSelectedDate] = useState(dates[0].iso);
  const [selectedTime, setSelectedTime] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (
      selectedTime &&
      getSlotAvailability(selectedDate, selectedBarberId, selectedTime).status === 'available'
    ) {
      return;
    }
    const nextFree = timeSlots.find(
      (slot) => getSlotAvailability(selectedDate, selectedBarberId, slot).status === 'available'
    );
    setSelectedTime(nextFree ?? '');
  }, [selectedDate, selectedBarberId, timeSlots]);

  const activeService = SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];
  const activeBarber = BARBERS.find((b) => b.id === selectedBarberId) ?? BARBERS[0];
  const activeDateObj = dates.find((d) => d.iso === selectedDate) ?? dates[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTime) {
      setError('Elige un bloque horario disponible.');
      return;
    }
    if (!clientName.trim()) {
      setError('Por favor ingresa tu nombre completo.');
      return;
    }
    if (!clientPhone.trim()) {
      setError('Por favor ingresa tu teléfono o WhatsApp.');
      return;
    }

    const res = createBooking({
      serviceId: activeService.id,
      barberId: activeBarber.id,
      dateIso: selectedDate,
      timeSlot: selectedTime,
      clientName,
      clientPhone,
      clientEmail,
      notes,
    });

    if (!res.ok || !res.booking) {
      setError(res.error ?? 'No se pudo completar la reserva.');
      return;
    }

    setError('');
    setConfirmedBooking(res.booking);
    setClientName('');
    setClientPhone('');
    setClientEmail('');
    setNotes('');
  };

  return (
    <section
      id="reservar"
      className="relative z-10 overflow-hidden border-t border-[#F3E9D2]/12 bg-[#07120E] px-4 py-24 sm:px-8 sm:py-32"
    >
      {/* Atmospheric low-opacity photo backdrop matching Paulina Mar #reservar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1920&q=80"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-20 saturate-75"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#07120E]/95 via-[#0B1914]/88 to-[#13261F]/90" />
        <div className="noise-bg absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left column: Headline + 3 Trust Bullets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="lg:col-span-5 lg:sticky lg:top-28"
        >
          <h2 className="font-serif text-3xl leading-[1.1] font-light tracking-[-0.02em] text-[#FAF8F5] sm:text-5xl">
            Tu corte y tu horario,{' '}
            <span className="italic font-normal text-[#E85D3F]">en una sola reserva</span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#9DB2A8]">
            Consulta los bloques ocupados y libres en tiempo real, elige a tu Master Barber y
            asegura tu silla sin esperas.
          </p>

          <div className="mt-9 space-y-5 border-t border-[#F3E9D2]/12 pt-8">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E85D3F]/15 text-[#E85D3F]">
                <Calendar className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[#FAF8F5]">
                  Calendario sincronizado en vivo
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#9DB2A8]">
                  Los bloques disponibles, ocupados y cerrados se actualizan al instante.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#34D399]/15 text-[#34D399]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[#FAF8F5]">Cero dobles reservas</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#9DB2A8]">
                  Una vez confirmado tu turno, ese horario queda bloqueado exclusivamente para ti.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F3E9D2]/15 text-[#F3E9D2]">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[#FAF8F5]">
                  Confirmación inmediata con código
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#9DB2A8]">
                  Recibes tu código de cita al instante y queda registrado en administración.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right column: Frosted 5-Step Interactive Booking Card */}
        <div className="lg:col-span-7">
          <div className="glass-panel rounded-[2rem] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.6)] sm:p-8">
            {confirmedBooking ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#34D399]/40 bg-[#34D399]/15 text-[#34D399]">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-3xl font-semibold text-[#FAF8F5]">
                  ¡Cita reservada, {confirmedBooking.clientName}!
                </h3>
                <p className="mt-2 text-sm text-[#9DB2A8]">
                  Tu bloque ya aparece como ocupado en la agenda y registrado en administración.
                </p>

                <div className="mx-auto mt-6 max-w-md space-y-2.5 rounded-2xl border border-[#F3E9D2]/15 bg-[#0B1914]/80 p-5 text-left text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#9DB2A8]">Código</span>
                    <span className="font-semibold text-[#E85D3F] tabular-nums">
                      {confirmedBooking.code}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#9DB2A8]">Servicio</span>
                    <span className="font-medium text-[#FAF8F5]">
                      {confirmedBooking.serviceName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#9DB2A8]">Barbero</span>
                    <span className="font-medium text-[#FAF8F5]">
                      {confirmedBooking.barberName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#9DB2A8]">Fecha y Hora</span>
                    <span className="font-medium text-[#FAF8F5] tabular-nums">
                      {confirmedBooking.dateIso} · {confirmedBooking.timeSlot}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmedBooking(null)}
                  className="btn-press btn-terracotta mt-7 cursor-pointer rounded-full px-7 py-3.5 text-xs font-semibold text-[#FAF8F5]"
                >
                  Hacer otra reserva
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                {/* 1. Service */}
                <div>
                  <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#F3E9D2] uppercase">
                    1 · Elige tu servicio
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {SERVICES.map((service) => {
                      const active = selectedServiceId === service.id;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => setSelectedServiceId(service.id)}
                          className={`btn-press flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors ${
                            active
                              ? 'border-[#E85D3F] bg-[#E85D3F]/18'
                              : 'border-[#F3E9D2]/12 bg-[#0B1914]/60 hover:border-[#F3E9D2]/30'
                          }`}
                        >
                          <div className="pr-2">
                            <p className="font-serif text-sm font-semibold text-[#FAF8F5]">
                              {service.name}
                            </p>
                            <p className="text-[11px] text-[#9DB2A8]">{service.duration}</p>
                          </div>
                          <span className="font-serif text-base font-semibold text-[#F3E9D2] tabular-nums">
                            ${service.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Master Barber */}
                <div>
                  <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#F3E9D2] uppercase">
                    2 · Master Barber
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {BARBERS.map((barber) => {
                      const active = selectedBarberId === barber.id;
                      const free = getDayAvailableCount(selectedDate, barber.id);
                      return (
                        <button
                          key={barber.id}
                          type="button"
                          onClick={() => setSelectedBarberId(barber.id)}
                          className={`btn-press flex cursor-pointer items-center gap-3 rounded-2xl border p-3 text-left transition-colors ${
                            active
                              ? 'border-[#E85D3F] bg-[#E85D3F]/18'
                              : 'border-[#F3E9D2]/12 bg-[#0B1914]/60 hover:border-[#F3E9D2]/30'
                          }`}
                        >
                          <img
                            src={barber.image}
                            alt={barber.name}
                            className="h-10 w-10 rounded-full object-cover object-top"
                          />
                          <div>
                            <p className="font-serif text-sm font-semibold text-[#FAF8F5]">
                              {barber.name.split(' ')[0]}
                            </p>
                            <p className="text-[11px] text-[#34D399] tabular-nums">{free} libres</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Calendar Strip (14 days) */}
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#F3E9D2] uppercase">
                      3 · Calendario (14 días)
                    </p>
                    <span className="text-[11px] text-[#9DB2A8]">{activeDateObj.fullLabel}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                    {dates.map((d) => {
                      const active = selectedDate === d.iso;
                      const free = getDayAvailableCount(d.iso, selectedBarberId);
                      return (
                        <button
                          key={d.iso}
                          type="button"
                          onClick={() => setSelectedDate(d.iso)}
                          className={`btn-press cursor-pointer rounded-2xl border px-1.5 py-2 text-center transition-colors ${
                            active
                              ? 'border-[#E85D3F] bg-[#E85D3F] text-[#FAF8F5]'
                              : 'border-[#F3E9D2]/12 bg-[#0B1914]/60 text-[#FAF8F5] hover:border-[#F3E9D2]/35'
                          }`}
                        >
                          <span className="block text-[10px] opacity-85">{d.dayName}</span>
                          <span className="block font-serif text-base font-semibold tabular-nums">
                            {d.dayNum}
                          </span>
                          <span
                            className={`mt-0.5 inline-block rounded-full px-1.5 text-[9px] font-semibold tabular-nums ${
                              active
                                ? 'bg-[#0B1914]/25 text-[#FAF8F5]'
                                : free > 0
                                  ? 'text-[#34D399]'
                                  : 'text-[#E85D3F]'
                            }`}
                          >
                            {free > 0 ? `${free} lib` : 'Lleno'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Time Blocks (Available vs Occupied vs Blocked) */}
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#F3E9D2] uppercase">
                      <Clock className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                      <span>4 · Bloques de horario</span>
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-[#9DB2A8]">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full bg-[#34D399]" /> Libre
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full bg-[#E85D3F]" /> Ocupado
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full bg-[#F3E9D2]/35" /> Bloqueado
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {timeSlots.map((slot) => {
                      const info = getSlotAvailability(selectedDate, selectedBarberId, slot);
                      const isAvailable = info.status === 'available';
                      const isBooked = info.status === 'booked';
                      const active = selectedTime === slot && isAvailable;

                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={!isAvailable}
                          onClick={() => setSelectedTime(slot)}
                          className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-xs font-semibold tabular-nums transition-colors ${
                            active
                              ? 'btn-press cursor-pointer border-[#E85D3F] bg-[#E85D3F] text-[#FAF8F5] shadow-[0_8px_20px_rgba(232,93,63,0.35)]'
                              : isAvailable
                                ? 'btn-press cursor-pointer border-[#F3E9D2]/15 bg-[#0B1914]/75 text-[#FAF8F5] hover:border-[#34D399]'
                                : isBooked
                                  ? 'cursor-not-allowed border-[#E85D3F]/25 bg-[#E85D3F]/10 text-[#E85D3F]/80'
                                  : 'cursor-not-allowed border-[#F3E9D2]/8 bg-[#0B1914]/35 text-[#9DB2A8]/55'
                          }`}
                        >
                          <span className={!isAvailable ? 'line-through' : ''}>{slot}</span>
                          {isAvailable ? (
                            <span
                              className={`text-[10px] ${
                                active ? 'text-[#FAF8F5]' : 'text-[#34D399]'
                              }`}
                            >
                              Libre
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px]">
                              <Lock className="h-3 w-3" aria-hidden="true" />
                              {isBooked ? 'Ocupado' : 'Cerrado'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. Client Data */}
                <div>
                  <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#F3E9D2] uppercase">
                    5 · Tus datos
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Nombre completo *"
                      aria-label="Nombre completo"
                      className="rounded-2xl border border-[#F3E9D2]/15 bg-[#0B1914]/80 px-4 py-3 text-sm text-[#FAF8F5] placeholder:text-[#9DB2A8]/60 focus:border-[#E85D3F] focus:outline-none"
                    />
                    <input
                      type="tel"
                      inputMode="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="Teléfono / WhatsApp *"
                      aria-label="Teléfono o WhatsApp"
                      className="rounded-2xl border border-[#F3E9D2]/15 bg-[#0B1914]/80 px-4 py-3 text-sm text-[#FAF8F5] placeholder:text-[#9DB2A8]/60 focus:border-[#E85D3F] focus:outline-none"
                    />
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="Correo electrónico (opcional)"
                      aria-label="Correo electrónico"
                      className="rounded-2xl border border-[#F3E9D2]/15 bg-[#0B1914]/80 px-4 py-3 text-sm text-[#FAF8F5] placeholder:text-[#9DB2A8]/60 focus:border-[#E85D3F] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Notas o estilo deseado (opcional)"
                      aria-label="Notas"
                      className="rounded-2xl border border-[#F3E9D2]/15 bg-[#0B1914]/80 px-4 py-3 text-sm text-[#FAF8F5] placeholder:text-[#9DB2A8]/60 focus:border-[#E85D3F] focus:outline-none"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#F47458]">
                    {error}
                  </p>
                )}

                {/* Live Estimated Summary & Submit */}
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#F3E9D2]/15 bg-[#0B1914]/85 p-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-[#9DB2A8] uppercase">
                      Resumen de reserva
                    </p>
                    <p className="mt-1 font-serif text-lg font-medium text-[#FAF8F5]">
                      {activeService.name} ·{' '}
                      <span className="text-[#F3E9D2] tabular-nums">${activeService.price}</span>
                    </p>
                    <p className="text-xs text-[#9DB2A8] tabular-nums">
                      {activeBarber.name} · {activeDateObj.fullLabel}{' '}
                      {selectedTime ? `a las ${selectedTime}` : '(sin bloque libre)'}
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={!selectedTime}
                    className="btn-press btn-terracotta cursor-pointer rounded-full px-7 py-3.5 text-sm font-semibold text-[#FAF8F5] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Confirmar Reserva →
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
