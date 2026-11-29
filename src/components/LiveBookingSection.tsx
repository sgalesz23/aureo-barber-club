import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  BARBERS,
  GR_BUSINESS,
  SERVICES,
  formatIsoReadable,
  toLocalIsoDate,
  type BarberItem,
  type ServiceItem,
} from '../data/grStudiosData';
import { type BookingRecord, useBookingStore } from '../context/BookingContext';
import { MonthlyCalendar } from './MonthlyCalendar';
import { GrLogoBadge } from './GrLogoBadge';
import { BarberAvatarArt } from './BarberAvatarArt';

interface LiveBookingSectionProps {
  preselectedService: ServiceItem | null;
  preselectedBarber: BarberItem | null;
  selectionVersion: number;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function LiveBookingSection({
  preselectedService,
  preselectedBarber,
  selectionVersion,
}: LiveBookingSectionProps) {
  const { timeSlots, getSlotAvailability, getDayAvailableCount, createBooking } =
    useBookingStore();

  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id);
  const [selectedBarberId, setSelectedBarberId] = useState(BARBERS[0].id);
  const [selectedDate, setSelectedDate] = useState(() => toLocalIsoDate(new Date()));
  const [selectedTime, setSelectedTime] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (selectionVersion === 0) return;
    if (preselectedService) setSelectedServiceId(preselectedService.id);
    if (preselectedBarber) setSelectedBarberId(preselectedBarber.id);
    setConfirmedBooking(null);
    setError('');
  }, [selectionVersion, preselectedService, preselectedBarber]);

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
  const readableDate = formatIsoReadable(selectedDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTime) {
      setError('Elige un bloque horario disponible en el calendario.');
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
      className="relative z-10 scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#050506] px-4 py-24 sm:px-8 sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1920&q=80"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover grayscale opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#050506]/95 via-[#070707]/90 to-[#121214]/92" />
        <div className="noise-bg absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="lg:sticky lg:top-28 lg:col-span-5"
        >
          <h2 className="font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-[#FFFFFF] sm:text-5xl">
            Agenda tu turno <span className="italic text-[#D4AF37]">directo en el calendario</span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#A1A1AA]">
            Navega por los meses completos, revisa bloques disponibles u ocupados en tiempo real
            entre las 9:00 a.m. y las 12:00 a.m., y recibe tu pase de reserva.
          </p>

          <div className="mt-9 space-y-5 border-t border-white/12 pt-8">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37]">
                <Calendar className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[#FFFFFF]">
                  Calendario mensual completo
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#A1A1AA]">
                  Consulta cualquier día del mes actual o meses futuros con cupos actualizados.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#10B981]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[#FFFFFF]">Cero dobles reservas</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#A1A1AA]">
                  Cada cita confirmada bloquea el horario al instante en el calendario público.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-[#FFFFFF]">
                <Sparkles className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[#FFFFFF]">
                  Pase exclusivo GR Studios
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#A1A1AA]">
                  Recibe tu código de cita al instante y confirma por WhatsApp si lo deseas.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-7">
          <div className="glass-panel rounded-[2rem] border border-[#D4AF37]/25 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.85)] sm:p-8">
            {confirmedBooking ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex max-w-md flex-col items-center rounded-[2rem] border border-[#D4AF37]/45 bg-[#070707] p-6 shadow-[0_0_50px_rgba(212,175,55,0.16)]">
                  <GrLogoBadge size="md" />
                  <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/15 px-3 py-1 font-mono text-xs font-semibold text-[#10B981]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    RESERVA CONFIRMADA
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#FFFFFF]">
                    ¡Te esperamos, {confirmedBooking.clientName}!
                  </h3>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    {GR_BUSINESS.addressLine1} · {GR_BUSINESS.city}
                  </p>

                  <div className="mt-6 w-full space-y-2.5 border-y border-dashed border-[#D4AF37]/30 py-5 text-left text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#A1A1AA]">Pase N°</span>
                      <span className="font-mono font-bold text-[#D4AF37] tabular-nums">
                        {confirmedBooking.code}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A1A1AA]">Servicio</span>
                      <span className="font-medium text-[#FFFFFF]">
                        {confirmedBooking.serviceName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A1A1AA]">Barbero</span>
                      <span className="font-medium text-[#FFFFFF]">
                        {confirmedBooking.barberName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A1A1AA]">Fecha y Hora</span>
                      <span className="font-mono font-medium text-[#FFFFFF] tabular-nums">
                        {formatIsoReadable(confirmedBooking.dateIso)} · {confirmedBooking.timeSlot}
                      </span>
                    </div>
                    <div className="flex justify-between pt-1">
                      <span className="text-[#A1A1AA]">Total estimado</span>
                      <span className="font-serif text-xl font-bold text-[#D4AF37] tabular-nums">
                        ${confirmedBooking.servicePrice}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex w-full flex-col gap-2.5 sm:flex-row">
                    <a
                      href={`${GR_BUSINESS.whatsappUrl}?text=${encodeURIComponent(
                        `Hola GR Studios! Acabo de agendar mi cita (${confirmedBooking.code}) para ${confirmedBooking.serviceName} con ${confirmedBooking.barberName} el ${confirmedBooking.dateIso} a las ${confirmedBooking.timeSlot}. Nombre: ${confirmedBooking.clientName}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-press inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#121214] px-5 py-3 text-xs font-semibold text-[#FFFFFF] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                      <span>Enviar por WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setConfirmedBooking(null)}
                      className="btn-press btn-gold flex-1 cursor-pointer rounded-full px-5 py-3 text-xs font-bold text-[#070707]"
                    >
                      Hacer otra reserva
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                {/* 1. Service */}
                <div>
                  <p className="mb-3 font-mono text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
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
                              ? 'border-[#D4AF37] bg-[#D4AF37]/15'
                              : 'border-white/10 bg-[#070707]/80 hover:border-white/30'
                          }`}
                        >
                          <div className="pr-2">
                            <p className="font-serif text-base font-semibold text-[#FFFFFF]">
                              {service.name}
                            </p>
                            <p className="font-mono text-[11px] text-[#A1A1AA]">
                              {service.duration}
                            </p>
                          </div>
                          <span className="font-serif text-lg font-bold text-[#D4AF37] tabular-nums">
                            ${service.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Barber (2 barbers with animated avatars) */}
                <div>
                  <p className="mb-3 font-mono text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                    2 · Elige tu barbero
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {BARBERS.map((barber) => {
                      const active = selectedBarberId === barber.id;
                      const free = getDayAvailableCount(selectedDate, barber.id);
                      return (
                        <button
                          key={barber.id}
                          type="button"
                          onClick={() => setSelectedBarberId(barber.id)}
                          className={`btn-press flex cursor-pointer items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-colors ${
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37]/15'
                              : 'border-white/10 bg-[#070707]/80 hover:border-white/30'
                          }`}
                        >
                          <BarberAvatarArt
                            barberId={barber.id}
                            name={barber.name}
                            variant="avatar"
                          />
                          <div>
                            <p className="font-serif text-base font-semibold text-[#FFFFFF]">
                              {barber.name}
                            </p>
                            <p className="font-mono text-[11px] text-[#10B981] tabular-nums">
                              {free} libres ese día
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Full Monthly Calendar */}
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                      3 · Selecciona el día en el calendario
                    </p>
                    <span className="font-mono text-xs font-medium text-[#FFFFFF]">
                      {readableDate}
                    </span>
                  </div>

                  <MonthlyCalendar
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                    barberId={selectedBarberId}
                  />
                </div>

                {/* 4. Time Blocks */}
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>4 · Bloques de horario ({readableDate})</span>
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-[#A1A1AA]">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full bg-[#10B981]" /> Libre
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full bg-[#EF4444]" /> Ocupado
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full bg-white/30" /> Bloqueado
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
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
                          className={`flex items-center justify-between rounded-2xl border px-3 py-2.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                            active
                              ? 'btn-press cursor-pointer border-[#D4AF37] bg-[#D4AF37] text-[#070707] shadow-[0_8px_22px_rgba(212,175,55,0.42)]'
                              : isAvailable
                                ? 'btn-press cursor-pointer border-white/15 bg-[#070707]/85 text-[#FFFFFF] hover:border-[#D4AF37]/65'
                                : isBooked
                                  ? 'cursor-not-allowed border-[#EF4444]/30 bg-[#EF4444]/10 text-[#EF4444]/85'
                                  : 'cursor-not-allowed border-white/8 bg-[#070707]/35 text-[#A1A1AA]/45'
                          }`}
                        >
                          <span className={!isAvailable ? 'line-through' : ''}>{slot}</span>
                          {isAvailable ? (
                            <span
                              className={`text-[9px] ${
                                active ? 'text-[#070707]' : 'text-[#10B981]'
                              }`}
                            >
                              Libre
                            </span>
                          ) : (
                            <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. Client Data */}
                <div>
                  <p className="mb-3 font-mono text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                    5 · Tus datos
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Nombre completo *"
                      aria-label="Nombre completo"
                      className="rounded-2xl border border-white/15 bg-[#070707]/90 px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#A1A1AA]/60 focus:border-[#D4AF37] focus:outline-none"
                    />
                    <input
                      type="tel"
                      inputMode="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="WhatsApp (ej. +58 424-0000000) *"
                      aria-label="Teléfono o WhatsApp"
                      className="rounded-2xl border border-white/15 bg-[#070707]/90 px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#A1A1AA]/60 focus:border-[#D4AF37] focus:outline-none"
                    />
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="Correo electrónico (opcional)"
                      aria-label="Correo electrónico"
                      className="rounded-2xl border border-white/15 bg-[#070707]/90 px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#A1A1AA]/60 focus:border-[#D4AF37] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Notas o estilo deseado (opcional)"
                      aria-label="Notas"
                      className="rounded-2xl border border-white/15 bg-[#070707]/90 px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#A1A1AA]/60 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#EF4444]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#070707]/95 p-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-[#A1A1AA] uppercase">
                      Resumen de reserva
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-[#FFFFFF]">
                      {activeService.name} ·{' '}
                      <span className="text-[#D4AF37] tabular-nums">${activeService.price}</span>
                    </p>
                    <p className="text-xs text-[#A1A1AA] tabular-nums">
                      {activeBarber.name} · {readableDate}{' '}
                      {selectedTime ? `a las ${selectedTime}` : '(sin bloque libre)'}
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={!selectedTime}
                    className="btn-press btn-gold cursor-pointer rounded-full px-7 py-3.5 text-sm font-bold text-[#070707] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Confirmar Cita →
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
