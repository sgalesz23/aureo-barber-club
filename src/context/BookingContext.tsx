import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { BARBERS, SERVICES, TIME_SLOTS, getUpcomingDates } from '../data/aureoData';

export type BookingStatus = 'confirmada' | 'completada' | 'cancelada';

export interface BookingRecord {
  id: string;
  code: string;
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  serviceDuration: string;
  barberId: string;
  barberName: string;
  dateIso: string;
  timeSlot: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  notes: string;
  status: BookingStatus;
  createdAt: string;
}

export interface BlockedSlot {
  id: string;
  dateIso: string;
  barberId: string;
  timeSlot: string;
  reason: string;
}

export interface SlotAvailability {
  status: 'available' | 'booked' | 'blocked';
  booking?: BookingRecord;
  blockReason?: string;
}

interface NewBookingInput {
  serviceId: string;
  barberId: string;
  dateIso: string;
  timeSlot: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  notes?: string;
}

interface BookingContextValue {
  bookings: BookingRecord[];
  timeSlots: string[];
  blockedSlots: BlockedSlot[];
  getSlotAvailability: (dateIso: string, barberId: string, timeSlot: string) => SlotAvailability;
  getDayAvailableCount: (dateIso: string, barberId: string) => number;
  createBooking: (input: NewBookingInput) => { ok: boolean; booking?: BookingRecord; error?: string };
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  deleteBooking: (bookingId: string) => void;
  addTimeSlot: (timeSlot: string) => { ok: boolean; error?: string };
  removeTimeSlot: (timeSlot: string) => void;
  toggleBlockSlot: (dateIso: string, barberId: string, timeSlot: string, reason?: string) => void;
  resetDemoData: () => void;
}

const STORAGE_BOOKINGS = 'aureo_bookings_v1';
const STORAGE_SLOTS = 'aureo_slots_v1';
const STORAGE_BLOCKED = 'aureo_blocked_v1';

function buildSeedBookings(): BookingRecord[] {
  const dates = getUpcomingDates(4);
  const today = dates[0].iso;
  const tomorrow = dates[1].iso;

  return [
    {
      id: 'seed-1',
      code: 'AUR-4821',
      serviceId: SERVICES[5].id,
      serviceName: SERVICES[5].name,
      servicePrice: SERVICES[5].price,
      serviceDuration: SERVICES[5].duration,
      barberId: BARBERS[0].id,
      barberName: BARBERS[0].name,
      dateIso: today,
      timeSlot: '11:00',
      clientName: 'Sebastián Alcázar',
      clientPhone: '+52 55 3812 4401',
      clientEmail: 'sebastian.alcazar@correo.com',
      notes: 'Prefiere acabado mate y café espresso al llegar.',
      status: 'confirmada',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'seed-2',
      code: 'AUR-7194',
      serviceId: SERVICES[1].id,
      serviceName: SERVICES[1].name,
      servicePrice: SERVICES[1].price,
      serviceDuration: SERVICES[1].duration,
      barberId: BARBERS[2].id,
      barberName: BARBERS[2].name,
      dateIso: today,
      timeSlot: '15:00',
      clientName: 'Alejandro Quiroga',
      clientPhone: '+52 55 9104 2278',
      clientEmail: 'a.quiroga@studio.mx',
      notes: 'Mid skin fade con textura arriba.',
      status: 'confirmada',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'seed-3',
      code: 'AUR-3056',
      serviceId: SERVICES[3].id,
      serviceName: SERVICES[3].name,
      servicePrice: SERVICES[3].price,
      serviceDuration: SERVICES[3].duration,
      barberId: BARBERS[1].id,
      barberName: BARBERS[1].name,
      dateIso: today,
      timeSlot: '18:00',
      clientName: 'Fernando Villalobos',
      clientPhone: '+52 55 6230 9811',
      clientEmail: 'fvillalobos@mail.com',
      notes: 'Piel sensible, usar tónico frío sin alcohol.',
      status: 'confirmada',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'seed-4',
      code: 'AUR-8840',
      serviceId: SERVICES[2].id,
      serviceName: SERVICES[2].name,
      servicePrice: SERVICES[2].price,
      serviceDuration: SERVICES[2].duration,
      barberId: BARBERS[0].id,
      barberName: BARBERS[0].name,
      dateIso: tomorrow,
      timeSlot: '12:30',
      clientName: 'Nicolás Ibarra',
      clientPhone: '+52 55 4490 1283',
      clientEmail: 'nicolas.ibarra@correo.com',
      notes: 'Evento formal por la noche.',
      status: 'confirmada',
      createdAt: new Date().toISOString(),
    },
  ];
}

function buildSeedBlocked(): BlockedSlot[] {
  const today = getUpcomingDates(2)[0].iso;
  return [
    {
      id: 'blk-seed-1',
      dateIso: today,
      barberId: BARBERS[1].id,
      timeSlot: '12:30',
      reason: 'Mantenimiento de herramientas',
    },
  ];
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BOOKINGS);
      if (saved) return JSON.parse(saved) as BookingRecord[];
    } catch {
      // ignore storage errors
    }
    return buildSeedBookings();
  });

  const [timeSlots, setTimeSlots] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SLOTS);
      if (saved) return JSON.parse(saved) as string[];
    } catch {
      // ignore storage errors
    }
    return [...TIME_SLOTS];
  });

  const [blockedSlots, setBlockedSlots] = useState<BlockedSlot[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BLOCKED);
      if (saved) return JSON.parse(saved) as BlockedSlot[];
    } catch {
      // ignore storage errors
    }
    return buildSeedBlocked();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SLOTS, JSON.stringify(timeSlots));
    } catch {
      // ignore
    }
  }, [timeSlots]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BLOCKED, JSON.stringify(blockedSlots));
    } catch {
      // ignore
    }
  }, [blockedSlots]);

  const getSlotAvailability = (
    dateIso: string,
    barberId: string,
    timeSlot: string
  ): SlotAvailability => {
    const activeBooking = bookings.find(
      (b) =>
        b.dateIso === dateIso &&
        b.barberId === barberId &&
        b.timeSlot === timeSlot &&
        b.status !== 'cancelada'
    );
    if (activeBooking) {
      return { status: 'booked', booking: activeBooking };
    }

    const blocked = blockedSlots.find(
      (s) =>
        s.dateIso === dateIso &&
        s.timeSlot === timeSlot &&
        (s.barberId === barberId || s.barberId === 'all')
    );
    if (blocked) {
      return { status: 'blocked', blockReason: blocked.reason };
    }

    return { status: 'available' };
  };

  const getDayAvailableCount = (dateIso: string, barberId: string): number => {
    return timeSlots.filter(
      (slot) => getSlotAvailability(dateIso, barberId, slot).status === 'available'
    ).length;
  };

  const createBooking = (input: NewBookingInput) => {
    const availability = getSlotAvailability(input.dateIso, input.barberId, input.timeSlot);
    if (availability.status !== 'available') {
      return {
        ok: false,
        error:
          availability.status === 'booked'
            ? 'Este bloque ya acaba de ser reservado. Por favor elige otro horario.'
            : 'Este bloque fue cerrado por el salón. Selecciona otro horario.',
      };
    }

    const service = SERVICES.find((s) => s.id === input.serviceId) ?? SERVICES[0];
    const barber = BARBERS.find((b) => b.id === input.barberId) ?? BARBERS[0];

    const record: BookingRecord = {
      id: `bk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      code: `AUR-${Math.floor(1000 + Math.random() * 9000)}`,
      serviceId: service.id,
      serviceName: service.name,
      servicePrice: service.price,
      serviceDuration: service.duration,
      barberId: barber.id,
      barberName: barber.name,
      dateIso: input.dateIso,
      timeSlot: input.timeSlot,
      clientName: input.clientName.trim(),
      clientPhone: input.clientPhone.trim(),
      clientEmail: input.clientEmail.trim(),
      notes: input.notes?.trim() || '',
      status: 'confirmada',
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [record, ...prev]);
    return { ok: true, booking: record };
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, status } : b)));
  };

  const deleteBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  const addTimeSlot = (rawTime: string) => {
    const cleaned = rawTime.trim();
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(cleaned)) {
      return { ok: false, error: 'Usa formato válido 24h (ej. 09:30 o 21:00).' };
    }
    if (timeSlots.includes(cleaned)) {
      return { ok: false, error: `El bloque ${cleaned} ya existe en la agenda.` };
    }
    setTimeSlots((prev) => [...prev, cleaned].sort());
    return { ok: true };
  };

  const removeTimeSlot = (timeSlot: string) => {
    setTimeSlots((prev) => prev.filter((s) => s !== timeSlot));
  };

  const toggleBlockSlot = (
    dateIso: string,
    barberId: string,
    timeSlot: string,
    reason = 'Bloqueado por administración'
  ) => {
    setBlockedSlots((prev) => {
      const exists = prev.find(
        (s) => s.dateIso === dateIso && s.barberId === barberId && s.timeSlot === timeSlot
      );
      if (exists) {
        return prev.filter((s) => s.id !== exists.id);
      }
      return [
        ...prev,
        {
          id: `blk-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          dateIso,
          barberId,
          timeSlot,
          reason,
        },
      ];
    });
  };

  const resetDemoData = () => {
    setBookings(buildSeedBookings());
    setTimeSlots([...TIME_SLOTS]);
    setBlockedSlots(buildSeedBlocked());
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        timeSlots,
        blockedSlots,
        getSlotAvailability,
        getDayAvailableCount,
        createBooking,
        updateBookingStatus,
        deleteBooking,
        addTimeSlot,
        removeTimeSlot,
        toggleBlockSlot,
        resetDemoData,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookingStore() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBookingStore must be used inside BookingProvider');
  return ctx;
}
