import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Check,
  ChevronLeft,
  Clock,
  Scissors,
  User,
  X,
} from 'lucide-react';
import {
  BARBERS,
  SERVICES,
  TIME_SLOTS,
  getUpcomingDates,
  type BarberItem,
  type ServiceItem,
} from '../data/aureoData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService: ServiceItem | null;
  initialBarber: BarberItem | null;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function BookingModal({
  isOpen,
  onClose,
  initialService,
  initialBarber,
}: BookingModalProps) {
  const dates = useMemo(() => getUpcomingDates(), []);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedService, setSelectedService] = useState<ServiceItem>(SERVICES[0]);
  const [selectedBarber, setSelectedBarber] = useState<BarberItem | null>(BARBERS[0]);
  const [selectedDate, setSelectedDate] = useState(dates[0].iso);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[2]);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [error, setError] = useState('');
  const [bookingCode, setBookingCode] = useState('');

  // Sync preselected service or barber whenever modal opens
  useEffect(() => {
    if (!isOpen) return;
    if (initialService) {
      setSelectedService(initialService);
      setStep(initialBarber ? 3 : 2);
    } else if (initialBarber) {
      setSelectedBarber(initialBarber);
      setStep(1);
    } else {
      setStep(1);
    }
    setError('');
  }, [isOpen, initialService, initialBarber]);

  // Close on Escape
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
    if (!clientName.trim()) {
      setError('Por favor ingresa tu nombre completo para registrar la cita.');
      return;
    }
    if (!clientPhone.trim()) {
      setError('Por favor ingresa un teléfono o WhatsApp de contacto.');
      return;
    }
    setError('');
    const randomCode = `AUR-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingCode(randomCode);
    setStep(4);
  };

  const formattedDate = dates.find((d) => d.iso === selectedDate);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Centered Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#141414] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/8 px-6 py-5">
              <div className="flex items-center gap-3">
                {step > 1 && step < 4 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : 1))}
                    aria-label="Volver al paso anterior"
                    className="btn-press inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#1C1C1E] text-[#F5F5F7] hover:border-[#C6A87C]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                )}
                <div>
                  <h2 id="booking-modal-title" className="font-serif text-xl font-semibold text-[#F5F5F7]">
                    {step === 4 ? 'Reserva Confirmada' : 'Reservar Cita'}
                  </h2>
                  {step < 4 && (
                    <p className="text-xs text-[#8E8E93] tabular-nums">
                      Paso {step} de 3 ·{' '}
                      {step === 1
                        ? 'Elige tu servicio'
                        : step === 2
                          ? 'Selecciona tu barbero'
                          : 'Fecha, hora y datos'}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ventana de reserva"
                className="btn-press inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#1C1C1E] text-[#8E8E93] hover:text-[#F5F5F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-6">
              {step === 1 && (
                <div className="space-y-3">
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
                            ? 'border-[#C6A87C] bg-[#C6A87C]/10'
                            : 'border-white/8 bg-[#1C1C1E] hover:border-white/20'
                        }`}
                      >
                        <div className="pr-4">
                          <div className="flex items-center gap-2">
                            <Scissors className="h-4 w-4 text-[#C6A87C]" aria-hidden="true" />
                            <span className="font-serif text-base font-medium text-[#F5F5F7]">
                              {service.name}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#8E8E93]">{service.duration}</p>
                        </div>
                        <span className="font-serif text-lg font-semibold text-[#C6A87C] tabular-nums">
                          ${service.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {step === 2 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {BARBERS.map((barber) => {
                    const active = selectedBarber?.id === barber.id;
                    return (
                      <button
                        key={barber.id}
                        type="button"
                        onClick={() => {
                          setSelectedBarber(barber);
                          setStep(3);
                        }}
                        className={`btn-press flex cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition-colors ${
                          active
                            ? 'border-[#C6A87C] bg-[#C6A87C]/10'
                            : 'border-white/8 bg-[#1C1C1E] hover:border-white/20'
                        }`}
                      >
                        <img
                          src={barber.image}
                          alt={barber.name}
                          className="h-14 w-14 rounded-full object-cover object-top grayscale"
                        />
                        <div>
                          <p className="font-serif text-base font-medium text-[#F5F5F7]">
                            {barber.name}
                          </p>
                          <p className="text-xs text-[#C6A87C]">{barber.role}</p>
                          <p className="mt-0.5 text-[11px] text-[#8E8E93]">{barber.experience}</p>
                        </div>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedBarber(null);
                      setStep(3);
                    }}
                    className={`btn-press flex cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition-colors ${
                      selectedBarber === null
                        ? 'border-[#C6A87C] bg-[#C6A87C]/10'
                        : 'border-white/8 bg-[#1C1C1E] hover:border-white/20'
                    }`}
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C6A87C]/30 bg-[#0A0A0A] text-[#C6A87C]">
                      <User className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-serif text-base font-medium text-[#F5F5F7]">
                        Primer Barbero Disponible
                      </p>
                      <p className="text-xs text-[#8E8E93]">
                        Asignación según disponibilidad inmediata
                      </p>
                    </div>
                  </button>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={handleConfirm} className="space-y-6">
                  {/* Date picker */}
                  <div>
                    <p className="mb-2.5 flex items-center gap-2 text-xs font-medium tracking-wider text-[#8E8E93] uppercase">
                      <Calendar className="h-3.5 w-3.5 text-[#C6A87C]" aria-hidden="true" />
                      Fecha disponible
                    </p>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                      {dates.map((d) => {
                        const active = selectedDate === d.iso;
                        return (
                          <button
                            key={d.iso}
                            type="button"
                            onClick={() => setSelectedDate(d.iso)}
                            className={`btn-press cursor-pointer rounded-xl border px-2 py-2.5 text-center transition-colors ${
                              active
                                ? 'border-[#C6A87C] bg-[#C6A87C] text-[#0A0A0A]'
                                : 'border-white/8 bg-[#1C1C1E] text-[#F5F5F7] hover:border-white/20'
                            }`}
                          >
                            <span className="block text-[11px] font-medium opacity-80">
                              {d.dayName}
                            </span>
                            <span className="mt-0.5 block font-serif text-lg font-semibold tabular-nums">
                              {d.dayNum}
                            </span>
                            <span className="block text-[10px] uppercase opacity-75">{d.month}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time slots */}
                  <div>
                    <p className="mb-2.5 flex items-center gap-2 text-xs font-medium tracking-wider text-[#8E8E93] uppercase">
                      <Clock className="h-3.5 w-3.5 text-[#C6A87C]" aria-hidden="true" />
                      Horario
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const active = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className={`btn-press cursor-pointer rounded-xl border py-2.5 text-sm font-medium tabular-nums transition-colors ${
                              active
                                ? 'border-[#C6A87C] bg-[#C6A87C] text-[#0A0A0A]'
                                : 'border-white/8 bg-[#1C1C1E] text-[#F5F5F7] hover:border-white/20'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Client details */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="client-name" className="mb-1.5 block text-xs text-[#8E8E93]">
                        Tu nombre
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Ej. Carlos Mendoza"
                        className="w-full rounded-xl border border-white/12 bg-[#1C1C1E] px-4 py-3 text-base text-[#F5F5F7] placeholder:text-[#8E8E93]/60 focus:border-[#C6A87C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="client-phone" className="mb-1.5 block text-xs text-[#8E8E93]">
                        Teléfono / WhatsApp
                      </label>
                      <input
                        id="client-phone"
                        type="tel"
                        inputMode="tel"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="+52 55 0000 0000"
                        className="w-full rounded-xl border border-white/12 bg-[#1C1C1E] px-4 py-3 text-base text-[#F5F5F7] placeholder:text-[#8E8E93]/60 focus:border-[#C6A87C] focus:outline-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#E5A99B]">
                      {error}
                    </p>
                  )}

                  {/* Summary footer */}
                  <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/8 bg-[#1C1C1E] p-4 sm:flex-row sm:items-center">
                    <div className="text-xs text-[#8E8E93]">
                      <p className="font-medium text-[#F5F5F7]">
                        {selectedService.name} ·{' '}
                        <span className="text-[#C6A87C] tabular-nums">
                          ${selectedService.price}
                        </span>
                      </p>
                      <p className="mt-0.5">
                        {selectedBarber ? selectedBarber.name : 'Primer Barbero Disponible'} ·{' '}
                        {formattedDate?.dayName} {formattedDate?.dayNum} {formattedDate?.month},{' '}
                        {selectedTime}
                      </p>
                    </div>
                    <button
                      type="submit"
                      className="btn-press cursor-pointer rounded-full bg-[#C6A87C] px-6 py-3 text-sm font-semibold text-[#0A0A0A] hover:bg-[#D9C09A]"
                    >
                      Confirmar Reserva
                    </button>
                  </div>
                </form>
              )}

              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  className="py-4 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', duration: 0.5, bounce: 0.25 }}
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A87C]/40 bg-[#C6A87C]/15 text-[#C6A87C]"
                  >
                    <Check className="h-8 w-8" aria-hidden="true" />
                  </motion.div>

                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#F5F5F7]">
                    Te esperamos, {clientName}
                  </h3>
                  <p className="mt-2 text-sm text-[#8E8E93]">
                    Tu lugar en AUREO Barber Club ha sido reservado.
                  </p>

                  <div className="mx-auto mt-6 max-w-md space-y-3 rounded-2xl border border-white/10 bg-[#1C1C1E] p-5 text-left text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#8E8E93]">Código</span>
                      <span className="font-semibold tracking-wider text-[#C6A87C] tabular-nums">
                        {bookingCode}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8E8E93]">Servicio</span>
                      <span className="font-medium text-[#F5F5F7]">{selectedService.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8E8E93]">Barbero</span>
                      <span className="font-medium text-[#F5F5F7]">
                        {selectedBarber ? selectedBarber.name : 'Primer Barbero Disponible'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8E8E93]">Fecha y hora</span>
                      <span className="font-medium text-[#F5F5F7] tabular-nums">
                        {formattedDate?.dayName} {formattedDate?.dayNum} {formattedDate?.month} ·{' '}
                        {selectedTime}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-white/8 pt-3">
                      <span className="text-[#8E8E93]">Total estimado</span>
                      <span className="font-serif text-lg font-semibold text-[#C6A87C] tabular-nums">
                        ${selectedService.price}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-press mt-7 cursor-pointer rounded-full bg-[#C6A87C] px-8 py-3 text-sm font-semibold text-[#0A0A0A] hover:bg-[#D9C09A]"
                  >
                    Finalizar
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
