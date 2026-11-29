import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  Clock,
  Lock,
  Scissors,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BARBERS,
  SERVICES,
  getUpcomingDates,
  type BarberItem,
  type ServiceItem,
} from '../data/aureoData';
import { useBookingStore } from '../context/BookingContext';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService: ServiceItem | null;
  initialBarber: BarberItem | null;
  initialDateIso?: string | null;
  initialTimeSlot?: string | null;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const CONFETTI_PIECES = [
  { x: -90, y: -55, rotate: -35, color: '#E85D3F' },
  { x: -55, y: -85, rotate: 20, color: '#F3E9D2' },
  { x: -18, y: -95, rotate: -15, color: '#34D399' },
  { x: 25, y: -92, rotate: 45, color: '#E85D3F' },
  { x: 65, y: -78, rotate: -30, color: '#F3E9D2' },
  { x: 92, y: -48, rotate: 25, color: '#E85D3F' },
  { x: -75, y: 20, rotate: 40, color: '#F3E9D2' },
  { x: 78, y: 24, rotate: -40, color: '#34D399' },
];

export function BookingModal({
  isOpen,
  onClose,
  initialService,
  initialBarber,
  initialDateIso,
  initialTimeSlot,
}: BookingModalProps) {
  const dates = useMemo(() => getUpcomingDates(14), []);
  const { timeSlots, getSlotAvailability, getDayAvailableCount, createBooking } =
    useBookingStore();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedService, setSelectedService] = useState<ServiceItem>(SERVICES[0]);
  const [selectedBarber, setSelectedBarber] = useState<BarberItem>(BARBERS[0]);
  const [selectedDate, setSelectedDate] = useState(dates[0].iso);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [bookingCode, setBookingCode] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    const targetService = initialService ?? SERVICES[0];
    const targetBarber = initialBarber ?? BARBERS[0];
    const targetDate = initialDateIso ?? dates[0].iso;

    setSelectedService(targetService);
    setSelectedBarber(targetBarber);
    setSelectedDate(targetDate);

    if (initialTimeSlot) {
      setSelectedTime(initialTimeSlot);
      setStep(3);
    } else {
      const firstFree = timeSlots.find(
        (slot) => getSlotAvailability(targetDate, targetBarber.id, slot).status === 'available'
      );
      setSelectedTime(firstFree ?? '');
      if (initialService && initialBarber) {
        setStep(3);
      } else if (initialService) {
        setStep(2);
      } else {
        setStep(1);
      }
    }
    setError('');
  }, [isOpen, initialService, initialBarber, initialDateIso, initialTimeSlot]);

  // Keep a valid available slot selected when date or barber changes
  useEffect(() => {
    if (!isOpen) return;
    if (
      selectedTime &&
      getSlotAvailability(selectedDate, selectedBarber.id, selectedTime).status === 'available'
    ) {
      return;
    }
    const nextFree = timeSlots.find(
      (slot) => getSlotAvailability(selectedDate, selectedBarber.id, slot).status === 'available'
    );
    setSelectedTime(nextFree ?? '');
  }, [selectedDate, selectedBarber.id, isOpen, timeSlots]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTime) {
      setError('No hay un bloque horario seleccionado. Elige un horario disponible.');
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

    const result = createBooking({
      serviceId: selectedService.id,
      barberId: selectedBarber.id,
      dateIso: selectedDate,
      timeSlot: selectedTime,
      clientName,
      clientPhone,
      clientEmail,
      notes,
    });

    if (!result.ok || !result.booking) {
      setError(result.error ?? 'No se pudo completar la reserva.');
      return;
    }

    setError('');
    setBookingCode(result.booking.code);
    setStep(4);
  };

  const formattedDate = dates.find((d) => d.iso === selectedDate);
  const progressFraction = step === 4 ? 1 : step / 3;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050C09]/78 backdrop-blur-md"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.32, 0.72, 0, 1] }}
            className="relative z-10 flex h-[100dvh] w-full max-w-xl flex-col border-l border-[#F3E9D2]/15 bg-[#0B1914] shadow-[-24px_0_80px_rgba(0,0,0,0.65)]"
          >
            {/* Header */}
            <div className="border-b border-[#F3E9D2]/12 bg-[#13261F]/70 px-6 pt-5 pb-4 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {step > 1 && step < 4 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : 1))}
                      aria-label="Volver al paso anterior"
                      className="btn-press inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/15 bg-[#0B1914] text-[#FAF8F5] hover:border-[#E85D3F]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                  )}
                  <div>
                    <h2
                      id="booking-modal-title"
                      className="font-serif text-xl font-semibold text-[#FAF8F5]"
                    >
                      {step === 4 ? '¡Reserva Confirmada!' : 'Agenda tu Ritual'}
                    </h2>
                    {step < 4 && (
                      <p className="text-xs text-[#9DB2A8] tabular-nums">
                        Paso {step} de 3 ·{' '}
                        {step === 1
                          ? 'Selecciona el servicio'
                          : step === 2
                            ? 'Elige tu barbero'
                            : 'Calendario, bloques horarios y datos'}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar panel de reservas"
                  className="btn-press inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/15 bg-[#0B1914] text-[#9DB2A8] hover:border-[#E85D3F] hover:text-[#FAF8F5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#0B1914]">
                <motion.div
                  animate={{ scaleX: progressFraction }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#E85D3F] to-[#F3E9D2]"
                />
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    className="space-y-3"
                  >
                    {SERVICES.map((service) => {
                      const active = selectedService.id === service.id;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => {
                            setSelectedService(service);
                            setStep(2);
                          }}
                          className={`btn-press flex w-full cursor-pointer items-center justify-between rounded-2xl border p-4 text-left transition-colors ${
                            active
                              ? 'border-[#E85D3F] bg-[#E85D3F]/14'
                              : 'border-[#F3E9D2]/12 bg-[#13261F]/70 hover:border-[#F3E9D2]/30'
                          }`}
                        >
                          <div className="pr-4">
                            <div className="flex flex-wrap items-center gap-2">
                              <Scissors className="h-4 w-4 text-[#E85D3F]" aria-hidden="true" />
                              <span className="font-serif text-base font-medium text-[#FAF8F5]">
                                {service.name}
                              </span>
                              {service.badge && (
                                <span className="rounded-full bg-[#F3E9D2]/15 px-2 py-0.5 text-[10px] font-semibold text-[#F3E9D2]">
                                  {service.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs text-[#9DB2A8]">{service.duration}</p>
                          </div>
                          <span className="font-serif text-xl font-semibold text-[#F3E9D2] tabular-nums">
                            ${service.price}
                          </span>
                        </button>
                      );
                    })}
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    className="space-y-3"
                  >
                    {BARBERS.map((barber) => {
                      const active = selectedBarber.id === barber.id;
                      const freeCount = getDayAvailableCount(selectedDate, barber.id);
                      return (
                        <button
                          key={barber.id}
                          type="button"
                          onClick={() => {
                            setSelectedBarber(barber);
                            setStep(3);
                          }}
                          className={`btn-press flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-colors ${
                            active
                              ? 'border-[#E85D3F] bg-[#E85D3F]/14'
                              : 'border-[#F3E9D2]/12 bg-[#13261F]/70 hover:border-[#F3E9D2]/30'
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <img
                              src={barber.image}
                              alt={barber.name}
                              className="h-14 w-14 rounded-full object-cover object-top"
                            />
                            <div>
                              <p className="font-serif text-base font-medium text-[#FAF8F5]">
                                {barber.name}
                              </p>
                              <p className="text-xs text-[#E85D3F]">{barber.role}</p>
                              <p className="mt-0.5 text-[11px] text-[#9DB2A8] tabular-nums">
                                {freeCount} bloques disponibles hoy
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#F3E9D2]" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.form
                    key="step-3"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    onSubmit={handleConfirm}
                    className="space-y-5"
                  >
                    {/* Calendar Strip */}
                    <div>
                      <p className="mb-2.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F3E9D2] uppercase">
                        <Calendar className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                        Calendario ({selectedBarber.name})
                      </p>
                      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                        {dates.slice(0, 7).map((d) => {
                          const active = selectedDate === d.iso;
                          const free = getDayAvailableCount(d.iso, selectedBarber.id);
                          return (
                            <button
                              key={d.iso}
                              type="button"
                              onClick={() => setSelectedDate(d.iso)}
                              className={`btn-press cursor-pointer rounded-2xl border px-1.5 py-2 text-center transition-colors ${
                                active
                                  ? 'border-[#E85D3F] bg-[#E85D3F] text-[#FAF8F5] shadow-[0_6px_18px_rgba(232,93,63,0.35)]'
                                  : 'border-[#F3E9D2]/12 bg-[#13261F]/70 text-[#FAF8F5] hover:border-[#F3E9D2]/30'
                              }`}
                            >
                              <span className="block text-[10px] font-medium opacity-85">
                                {d.dayName}
                              </span>
                              <span className="mt-0.5 block font-serif text-base font-semibold tabular-nums">
                                {d.dayNum}
                              </span>
                              <span className="block text-[9px] uppercase opacity-75">
                                {free} lib
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time Blocks showing Available vs Occupied/Blocked */}
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F3E9D2] uppercase">
                          <Clock className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                          Bloques de horario
                        </p>
                        <div className="flex items-center gap-3 text-[10px] text-[#9DB2A8]">
                          <span className="inline-flex items-center gap-1">
                            <span className="h-2 w-2 rounded-full bg-[#34D399]" /> Libre
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <span className="h-2 w-2 rounded-full bg-[#E85D3F]" /> Ocupado
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {timeSlots.map((slot) => {
                          const availability = getSlotAvailability(
                            selectedDate,
                            selectedBarber.id,
                            slot
                          );
                          const isAvailable = availability.status === 'available';
                          const isBooked = availability.status === 'booked';
                          const active = selectedTime === slot && isAvailable;

                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={!isAvailable}
                              onClick={() => setSelectedTime(slot)}
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium tabular-nums transition-colors ${
                                active
                                  ? 'btn-press cursor-pointer border-[#E85D3F] bg-[#E85D3F] text-[#FAF8F5] shadow-[0_6px_18px_rgba(232,93,63,0.35)]'
                                  : isAvailable
                                    ? 'btn-press cursor-pointer border-[#F3E9D2]/15 bg-[#13261F]/70 text-[#FAF8F5] hover:border-[#34D399]/60'
                                    : isBooked
                                      ? 'cursor-not-allowed border-[#E85D3F]/25 bg-[#E85D3F]/10 text-[#E85D3F]/80 line-through'
                                      : 'cursor-not-allowed border-[#F3E9D2]/8 bg-[#13261F]/35 text-[#9DB2A8]/55'
                              }`}
                            >
                              {!isAvailable && <Lock className="h-3 w-3" aria-hidden="true" />}
                              <span>{slot}</span>
                              {!isAvailable && (
                                <span className="text-[10px] no-underline">
                                  ({isBooked ? 'Ocupado' : 'Cerrado'})
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Client Fields */}
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="modal-client-name" className="mb-1 block text-xs text-[#9DB2A8]">
                          Nombre completo *
                        </label>
                        <input
                          id="modal-client-name"
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Ej. Carlos Mendoza"
                          className="w-full rounded-2xl border border-[#F3E9D2]/15 bg-[#13261F] px-4 py-2.5 text-base text-[#FAF8F5] placeholder:text-[#9DB2A8]/55 focus:border-[#E85D3F] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="modal-client-phone"
                          className="mb-1 block text-xs text-[#9DB2A8]"
                        >
                          Teléfono / WhatsApp *
                        </label>
                        <input
                          id="modal-client-phone"
                          type="tel"
                          inputMode="tel"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="+52 55 0000 0000"
                          className="w-full rounded-2xl border border-[#F3E9D2]/15 bg-[#13261F] px-4 py-2.5 text-base text-[#FAF8F5] placeholder:text-[#9DB2A8]/55 focus:border-[#E85D3F] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="modal-client-email"
                          className="mb-1 block text-xs text-[#9DB2A8]"
                        >
                          Correo electrónico (opcional)
                        </label>
                        <input
                          id="modal-client-email"
                          type="email"
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="carlos@correo.com"
                          className="w-full rounded-2xl border border-[#F3E9D2]/15 bg-[#13261F] px-4 py-2.5 text-base text-[#FAF8F5] placeholder:text-[#9DB2A8]/55 focus:border-[#E85D3F] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="modal-client-notes"
                          className="mb-1 block text-xs text-[#9DB2A8]"
                        >
                          Notas / preferencias
                        </label>
                        <input
                          id="modal-client-notes"
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Ej. Fade medio, café americano"
                          className="w-full rounded-2xl border border-[#F3E9D2]/15 bg-[#13261F] px-4 py-2.5 text-base text-[#FAF8F5] placeholder:text-[#9DB2A8]/55 focus:border-[#E85D3F] focus:outline-none"
                        />
                      </div>
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-[#F47458]">
                        {error}
                      </p>
                    )}

                    <div className="rounded-2xl border border-[#F3E9D2]/15 bg-[#13261F]/90 p-5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-serif text-base font-medium text-[#FAF8F5]">
                          {selectedService.name}
                        </span>
                        <span className="font-serif text-xl font-semibold text-[#F3E9D2] tabular-nums">
                          ${selectedService.price}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#9DB2A8]">
                        {selectedBarber.name} · {formattedDate?.dayName} {formattedDate?.dayNum}{' '}
                        {formattedDate?.month} {selectedTime ? `a las ${selectedTime}` : '(sin horario)'}
                      </p>

                      <button
                        type="submit"
                        disabled={!selectedTime}
                        className="group btn-press terracotta-glow mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E85D3F] px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#F47458] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        <span>Confirmar Cita</span>
                      </button>
                    </div>
                  </motion.form>
                )}

                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                    className="relative py-8 text-center"
                  >
                    <div aria-hidden="true" className="pointer-events-none relative mx-auto h-0 w-0">
                      {CONFETTI_PIECES.map((piece, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ opacity: 1, x: 0, y: 20, scale: 0.5, rotate: 0 }}
                          animate={{
                            opacity: [1, 1, 0],
                            x: piece.x,
                            y: piece.y,
                            scale: [0.6, 1.1, 0.8],
                            rotate: piece.rotate,
                          }}
                          transition={{ duration: 0.95, delay: 0.08, ease: EASE_OUT }}
                          style={{ backgroundColor: piece.color }}
                          className="absolute top-8 left-0 h-2.5 w-2.5 rounded-sm"
                        />
                      ))}
                    </div>

                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#E85D3F]/45 bg-[#E85D3F]/15">
                      <svg
                        viewBox="0 0 36 36"
                        className="h-10 w-10 text-[#E85D3F]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M8 18.5L15 25.5L28 11.5"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.45, delay: 0.15, ease: EASE_OUT }}
                        />
                      </svg>
                    </div>

                    <h3 className="mt-6 font-serif text-3xl font-semibold text-[#FAF8F5]">
                      ¡Nos vemos pronto, {clientName}!
                    </h3>
                    <p className="mt-2 text-sm text-[#9DB2A8]">
                      Tu bloque horario ya quedó reservado en la agenda en vivo.
                    </p>

                    <div className="mt-7 space-y-3 rounded-3xl border border-[#F3E9D2]/15 bg-[#13261F]/85 p-6 text-left text-sm">
                      <div className="flex justify-between">
                        <span className="text-[#9DB2A8]">Código de cita</span>
                        <span className="font-semibold tracking-wider text-[#E85D3F] tabular-nums">
                          {bookingCode}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#9DB2A8]">Ritual</span>
                        <span className="font-medium text-[#FAF8F5]">{selectedService.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#9DB2A8]">Master Barber</span>
                        <span className="font-medium text-[#FAF8F5]">{selectedBarber.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#9DB2A8]">Fecha y hora</span>
                        <span className="font-medium text-[#FAF8F5] tabular-nums">
                          {formattedDate?.dayName} {formattedDate?.dayNum} {formattedDate?.month} ·{' '}
                          {selectedTime}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-[#F3E9D2]/12 pt-3">
                        <span className="text-[#9DB2A8]">Total en salón</span>
                        <span className="font-serif text-xl font-semibold text-[#F3E9D2] tabular-nums">
                          ${selectedService.price}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      className="btn-press terracotta-glow mt-7 cursor-pointer rounded-full bg-[#E85D3F] px-8 py-3.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#F47458]"
                    >
                      Volver a AUREO
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
