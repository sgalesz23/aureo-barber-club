import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Lock,
  Mail,
  Phone,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
  Unlock,
  User,
  XCircle,
} from 'lucide-react';
import { BARBERS, getUpcomingDates } from '../data/aureoData';
import { type BookingStatus, useBookingStore } from '../context/BookingContext';

interface AdminDashboardProps {
  onBackToSite: () => void;
  onOpenNewBooking: () => void;
}

const STATUS_BADGE: Record<BookingStatus, { label: string; classes: string }> = {
  confirmada: {
    label: 'Confirmada',
    classes: 'border-[#34D399]/35 bg-[#34D399]/15 text-[#34D399]',
  },
  completada: {
    label: 'Completada',
    classes: 'border-[#F3E9D2]/35 bg-[#F3E9D2]/15 text-[#F3E9D2]',
  },
  cancelada: {
    label: 'Cancelada',
    classes: 'border-[#E85D3F]/35 bg-[#E85D3F]/15 text-[#E85D3F]',
  },
};

export function AdminDashboard({ onBackToSite, onOpenNewBooking }: AdminDashboardProps) {
  const dates = useMemo(() => getUpcomingDates(14), []);
  const {
    bookings,
    timeSlots,
    getSlotAvailability,
    getDayAvailableCount,
    updateBookingStatus,
    deleteBooking,
    addTimeSlot,
    removeTimeSlot,
    toggleBlockSlot,
    resetDemoData,
  } = useBookingStore();

  const [activeTab, setActiveTab] = useState<'reservas' | 'horarios'>('reservas');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');
  const [barberFilter, setBarberFilter] = useState<string>('all');

  // Schedule manager states
  const [manageDate, setManageDate] = useState(dates[0].iso);
  const [manageBarberId, setManageBarberId] = useState(BARBERS[0].id);
  const [newSlotInput, setNewSlotInput] = useState('09:30');
  const [slotFeedback, setSlotFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [blockReason, setBlockReason] = useState('Pausa / Evento privado');

  // Live operational stats
  const confirmedCount = bookings.filter((b) => b.status === 'confirmada').length;
  const completedCount = bookings.filter((b) => b.status === 'completada').length;
  const projectedRevenue = bookings
    .filter((b) => b.status !== 'cancelada')
    .reduce((acc, b) => acc + b.servicePrice, 0);
  const todayFreeTotal = BARBERS.reduce(
    (acc, barber) => acc + getDayAvailableCount(dates[0].iso, barber.id),
    0
  );

  const filteredBookings = bookings.filter((b) => {
    if (statusFilter !== 'all' && b.status !== statusFilter) return false;
    if (barberFilter !== 'all' && b.barberId !== barberFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        b.clientName.toLowerCase().includes(q) ||
        b.clientPhone.toLowerCase().includes(q) ||
        b.clientEmail.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q) ||
        b.serviceName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addTimeSlot(newSlotInput);
    if (!res.ok) {
      setSlotFeedback({ ok: false, msg: res.error ?? 'Error al añadir bloque' });
      return;
    }
    setSlotFeedback({ ok: true, msg: `Bloque ${newSlotInput} añadido a la agenda.` });
  };

  return (
    <div className="relative z-10 min-h-screen bg-[#0B1914] px-4 pt-6 pb-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Top Admin Header */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#F3E9D2]/14 bg-[#13261F]/85 p-5 backdrop-blur-xl sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E85D3F]/40 bg-[#E85D3F]/15 text-[#E85D3F]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-serif text-2xl font-semibold text-[#FAF8F5]">
                Panel de Administración · AUREO
              </h1>
              <p className="text-xs text-[#9DB2A8]">
                Gestión de reservas, datos de clientes y bloques horarios en tiempo real
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenNewBooking}
              className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#E85D3F] px-4 py-2.5 text-xs font-semibold text-[#FAF8F5] hover:bg-[#F47458]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Nueva Reserva</span>
            </button>

            <button
              type="button"
              onClick={resetDemoData}
              title="Restaurar datos de ejemplo"
              className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F3E9D2]/15 bg-[#0B1914]/70 px-4 py-2.5 text-xs font-medium text-[#9DB2A8] hover:border-[#F3E9D2]/40 hover:text-[#FAF8F5]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restaurar Demo</span>
            </button>

            <button
              type="button"
              onClick={onBackToSite}
              className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F3E9D2]/20 bg-[#0B1914] px-4 py-2.5 text-xs font-semibold text-[#F3E9D2] hover:border-[#E85D3F]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Volver a la Web</span>
            </button>
          </div>
        </div>

        {/* KPI Summary Row */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#F3E9D2]/12 bg-[#13261F]/70 p-5">
            <p className="text-xs text-[#9DB2A8]">Citas Confirmadas</p>
            <p className="mt-2 font-serif text-3xl font-semibold text-[#FAF8F5] tabular-nums">
              {confirmedCount}
            </p>
          </div>
          <div className="rounded-2xl border border-[#F3E9D2]/12 bg-[#13261F]/70 p-5">
            <p className="text-xs text-[#9DB2A8]">Completadas</p>
            <p className="mt-2 font-serif text-3xl font-semibold text-[#F3E9D2] tabular-nums">
              {completedCount}
            </p>
          </div>
          <div className="rounded-2xl border border-[#F3E9D2]/12 bg-[#13261F]/70 p-5">
            <p className="text-xs text-[#9DB2A8]">Ingresos Activos</p>
            <p className="mt-2 font-serif text-3xl font-semibold text-[#E85D3F] tabular-nums">
              ${projectedRevenue}
            </p>
          </div>
          <div className="rounded-2xl border border-[#F3E9D2]/12 bg-[#13261F]/70 p-5">
            <p className="text-xs text-[#9DB2A8]">Bloques Libres Hoy</p>
            <p className="mt-2 font-serif text-3xl font-semibold text-[#34D399] tabular-nums">
              {todayFreeTotal}
            </p>
          </div>
        </div>

        {/* Admin Section Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Secciones de administración"
            className="inline-flex gap-1.5 rounded-full border border-[#F3E9D2]/12 bg-[#13261F]/80 p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'reservas'}
              onClick={() => setActiveTab('reservas')}
              className={`relative cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === 'reservas' ? 'text-[#FAF8F5]' : 'text-[#9DB2A8] hover:text-[#F3E9D2]'
              }`}
            >
              {activeTab === 'reservas' && (
                <motion.span
                  layoutId="admin-tab-pill"
                  transition={{ type: 'spring', duration: 0.38, bounce: 0.15 }}
                  className="absolute inset-0 rounded-full bg-[#E85D3F]"
                />
              )}
              <span className="relative z-10">Reservas y Clientes ({bookings.length})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'horarios'}
              onClick={() => setActiveTab('horarios')}
              className={`relative cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === 'horarios' ? 'text-[#FAF8F5]' : 'text-[#9DB2A8] hover:text-[#F3E9D2]'
              }`}
            >
              {activeTab === 'horarios' && (
                <motion.span
                  layoutId="admin-tab-pill"
                  transition={{ type: 'spring', duration: 0.38, bounce: 0.15 }}
                  className="absolute inset-0 rounded-full bg-[#E85D3F]"
                />
              )}
              <span className="relative z-10">Calendario &amp; Bloques de Horas</span>
            </button>
          </div>
        </div>

        {/* TAB 1: BOOKINGS & CLIENT DATA */}
        {activeTab === 'reservas' && (
          <div className="mt-6 space-y-5">
            {/* Search & Filters */}
            <div className="grid gap-3 rounded-2xl border border-[#F3E9D2]/12 bg-[#13261F]/70 p-4 md:grid-cols-12">
              <div className="relative md:col-span-5">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9DB2A8]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar cliente, teléfono, email o código..."
                  className="w-full rounded-xl border border-[#F3E9D2]/12 bg-[#0B1914]/80 py-2.5 pr-4 pl-10 text-sm text-[#FAF8F5] placeholder:text-[#9DB2A8]/60 focus:border-[#E85D3F] focus:outline-none"
                />
              </div>

              <div className="md:col-span-3">
                <select
                  aria-label="Filtrar por estado"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'all' | BookingStatus)}
                  className="w-full rounded-xl border border-[#F3E9D2]/12 bg-[#0B1914]/80 px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:border-[#E85D3F] focus:outline-none"
                >
                  <option value="all">Todos los estados</option>
                  <option value="confirmada">Confirmadas</option>
                  <option value="completada">Completadas</option>
                  <option value="cancelada">Canceladas</option>
                </select>
              </div>

              <div className="md:col-span-4">
                <select
                  aria-label="Filtrar por barbero"
                  value={barberFilter}
                  onChange={(e) => setBarberFilter(e.target.value)}
                  className="w-full rounded-xl border border-[#F3E9D2]/12 bg-[#0B1914]/80 px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:border-[#E85D3F] focus:outline-none"
                >
                  <option value="all">Todos los Master Barbers</option>
                  {BARBERS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Bookings List */}
            {filteredBookings.length === 0 ? (
              <div className="rounded-3xl border border-[#F3E9D2]/12 bg-[#13261F]/60 p-12 text-center">
                <p className="font-serif text-xl text-[#FAF8F5]">
                  No hay reservas que coincidan con el filtro
                </p>
                <p className="mt-2 text-sm text-[#9DB2A8]">
                  Prueba limpiando el buscador o seleccionando otro estado.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                    setBarberFilter('all');
                  }}
                  className="btn-press mt-5 cursor-pointer rounded-full border border-[#F3E9D2]/20 bg-[#0B1914] px-5 py-2.5 text-xs font-semibold text-[#F3E9D2] hover:border-[#E85D3F]"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {filteredBookings.map((booking) => {
                  const badge = STATUS_BADGE[booking.status];
                  return (
                    <div
                      key={booking.id}
                      className="rounded-2xl border border-[#F3E9D2]/12 bg-[#13261F]/75 p-5 transition-colors hover:border-[#F3E9D2]/25"
                    >
                      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                        {/* Left: Client & Contact Info */}
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="rounded-full bg-[#0B1914] px-2.5 py-1 text-xs font-semibold tracking-wider text-[#F3E9D2] tabular-nums">
                              {booking.code}
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badge.classes}`}
                            >
                              {badge.label}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#FAF8F5] tabular-nums">
                              <Calendar className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                              {booking.dateIso} · {booking.timeSlot}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                            <h3 className="flex items-center gap-1.5 font-serif text-xl font-semibold text-[#FAF8F5]">
                              <User className="h-4 w-4 text-[#E85D3F]" aria-hidden="true" />
                              {booking.clientName}
                            </h3>
                            <a
                              href={`tel:${booking.clientPhone}`}
                              className="inline-flex items-center gap-1.5 text-xs text-[#9DB2A8] hover:text-[#F3E9D2] tabular-nums"
                            >
                              <Phone className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                              {booking.clientPhone}
                            </a>
                            {booking.clientEmail && (
                              <span className="inline-flex items-center gap-1.5 text-xs text-[#9DB2A8]">
                                <Mail className="h-3.5 w-3.5 text-[#F3E9D2]" aria-hidden="true" />
                                {booking.clientEmail}
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-[#9DB2A8]">
                            <span className="font-semibold text-[#F3E9D2]">{booking.serviceName}</span>{' '}
                            (<span className="tabular-nums">${booking.servicePrice}</span> ·{' '}
                            {booking.serviceDuration}) con{' '}
                            <span className="font-medium text-[#FAF8F5]">{booking.barberName}</span>
                          </p>

                          {booking.notes && (
                            <p className="rounded-xl border border-[#F3E9D2]/8 bg-[#0B1914]/55 px-3 py-2 text-xs text-[#9DB2A8]">
                              Nota: {booking.notes}
                            </p>
                          )}
                        </div>

                        {/* Right: Actions */}
                        <div className="flex flex-wrap items-center gap-2">
                          {booking.status !== 'completada' && (
                            <button
                              type="button"
                              onClick={() => updateBookingStatus(booking.id, 'completada')}
                              className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#34D399]/35 bg-[#34D399]/12 px-3.5 py-2 text-xs font-semibold text-[#34D399] hover:bg-[#34D399]/22"
                            >
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Completar</span>
                            </button>
                          )}

                          {booking.status === 'cancelada' && (
                            <button
                              type="button"
                              onClick={() => updateBookingStatus(booking.id, 'confirmada')}
                              className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F3E9D2]/25 bg-[#0B1914] px-3.5 py-2 text-xs font-semibold text-[#F3E9D2]"
                            >
                              <span>Reactivar</span>
                            </button>
                          )}

                          {booking.status !== 'cancelada' && (
                            <button
                              type="button"
                              onClick={() => updateBookingStatus(booking.id, 'cancelada')}
                              className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E85D3F]/35 bg-[#E85D3F]/12 px-3.5 py-2 text-xs font-semibold text-[#E85D3F] hover:bg-[#E85D3F]/22"
                            >
                              <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Cancelar y liberar</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => deleteBooking(booking.id)}
                            aria-label={`Eliminar reserva ${booking.code}`}
                            className="btn-press inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/12 bg-[#0B1914]/70 text-[#9DB2A8] hover:border-[#E85D3F] hover:text-[#E85D3F]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: TIME BLOCKS & SCHEDULE MANAGER */}
        {activeTab === 'horarios' && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Left: Add & Manage Global Time Blocks */}
            <div className="space-y-5 lg:col-span-4">
              <div className="rounded-3xl border border-[#F3E9D2]/12 bg-[#13261F]/80 p-6">
                <h2 className="font-serif text-xl font-semibold text-[#FAF8F5]">
                  Añadir bloque de hora
                </h2>
                <p className="mt-1 text-xs text-[#9DB2A8]">
                  Agrega nuevos horarios disponibles al calendario de los clientes.
                </p>

                <form onSubmit={handleAddSlot} className="mt-4 flex gap-2">
                  <input
                    type="time"
                    value={newSlotInput}
                    onChange={(e) => setNewSlotInput(e.target.value)}
                    aria-label="Nueva hora de bloque"
                    className="flex-1 rounded-xl border border-[#F3E9D2]/15 bg-[#0B1914] px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:border-[#E85D3F] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#E85D3F] px-4 py-2.5 text-xs font-semibold text-[#FAF8F5] hover:bg-[#F47458]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Añadir</span>
                  </button>
                </form>

                {slotFeedback && (
                  <p
                    className={`mt-2.5 text-xs font-medium ${
                      slotFeedback.ok ? 'text-[#34D399]' : 'text-[#E85D3F]'
                    }`}
                  >
                    {slotFeedback.msg}
                  </p>
                )}

                <div className="mt-6 border-t border-[#F3E9D2]/10 pt-5">
                  <p className="mb-3 text-xs font-semibold tracking-wider text-[#F3E9D2] uppercase">
                    Bloques activos ({timeSlots.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map((slot) => (
                      <span
                        key={slot}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#F3E9D2]/15 bg-[#0B1914] px-3 py-1.5 text-xs font-medium text-[#FAF8F5] tabular-nums"
                      >
                        {slot}
                        <button
                          type="button"
                          onClick={() => removeTimeSlot(slot)}
                          aria-label={`Quitar bloque ${slot}`}
                          className="cursor-pointer text-[#9DB2A8] hover:text-[#E85D3F]"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Per-Day & Per-Barber Block Occupancy / Blocking */}
            <div className="rounded-3xl border border-[#F3E9D2]/12 bg-[#13261F]/80 p-6 lg:col-span-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#FAF8F5]">
                    Control de Bloques por Día y Barbero
                  </h2>
                  <p className="mt-1 text-xs text-[#9DB2A8]">
                    Revisa quién reservó cada hora o bloquea/desbloquea turnos manualmente.
                  </p>
                </div>

                <input
                  type="text"
                  value={blockReason}
                  onChange={(e) => setBlockReason(e.target.value)}
                  aria-label="Motivo de bloqueo"
                  placeholder="Motivo de bloqueo"
                  className="rounded-xl border border-[#F3E9D2]/12 bg-[#0B1914] px-3.5 py-2 text-xs text-[#FAF8F5] focus:border-[#E85D3F] focus:outline-none sm:w-52"
                />
              </div>

              {/* Barber selector */}
              <div className="mt-5 flex flex-wrap gap-2">
                {BARBERS.map((b) => {
                  const active = manageBarberId === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setManageBarberId(b.id)}
                      className={`btn-press cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#E85D3F] bg-[#E85D3F] text-[#FAF8F5]'
                          : 'border-[#F3E9D2]/15 bg-[#0B1914] text-[#9DB2A8] hover:text-[#FAF8F5]'
                      }`}
                    >
                      {b.name}
                    </button>
                  );
                })}
              </div>

              {/* Date selector */}
              <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7">
                {dates.slice(0, 7).map((d) => {
                  const active = manageDate === d.iso;
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => setManageDate(d.iso)}
                      className={`btn-press cursor-pointer rounded-xl border px-2 py-2 text-center transition-colors ${
                        active
                          ? 'border-[#F3E9D2] bg-[#F3E9D2] text-[#0B1914]'
                          : 'border-[#F3E9D2]/12 bg-[#0B1914]/70 text-[#FAF8F5] hover:border-[#F3E9D2]/35'
                      }`}
                    >
                      <span className="block text-[10px] font-medium opacity-80">{d.dayName}</span>
                      <span className="block font-serif text-base font-semibold tabular-nums">
                        {d.dayNum}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Slots Matrix */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {timeSlots.map((slot) => {
                  const info = getSlotAvailability(manageDate, manageBarberId, slot);

                  return (
                    <div
                      key={slot}
                      className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${
                        info.status === 'booked'
                          ? 'border-[#E85D3F]/35 bg-[#E85D3F]/10'
                          : info.status === 'blocked'
                            ? 'border-[#F3E9D2]/15 bg-[#0B1914]/45'
                            : 'border-[#34D399]/25 bg-[#0B1914]/75'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-[#F3E9D2]" aria-hidden="true" />
                          <span className="font-serif text-lg font-semibold text-[#FAF8F5] tabular-nums">
                            {slot}
                          </span>
                        </div>
                        {info.status === 'booked' && info.booking ? (
                          <div className="mt-1 text-xs">
                            <p className="font-semibold text-[#FAF8F5]">
                              {info.booking.clientName} ({info.booking.code})
                            </p>
                            <p className="text-[#9DB2A8]">
                              {info.booking.serviceName} · {info.booking.clientPhone}
                            </p>
                          </div>
                        ) : info.status === 'blocked' ? (
                          <p className="mt-1 text-xs text-[#9DB2A8]">
                            Bloqueado: {info.blockReason}
                          </p>
                        ) : (
                          <p className="mt-1 text-xs text-[#34D399]">Disponible para clientes</p>
                        )}
                      </div>

                      <div>
                        {info.status === 'booked' && info.booking ? (
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(info.booking!.id, 'cancelada')}
                            className="btn-press cursor-pointer rounded-full border border-[#E85D3F]/40 bg-[#0B1914] px-3 py-1.5 text-[11px] font-semibold text-[#E85D3F] hover:bg-[#E85D3F] hover:text-[#FAF8F5]"
                          >
                            Liberar
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              toggleBlockSlot(manageDate, manageBarberId, slot, blockReason)
                            }
                            className={`btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold ${
                              info.status === 'blocked'
                                ? 'border-[#34D399]/40 bg-[#34D399]/15 text-[#34D399]'
                                : 'border-[#F3E9D2]/20 bg-[#13261F] text-[#F3E9D2] hover:border-[#E85D3F]'
                            }`}
                          >
                            {info.status === 'blocked' ? (
                              <>
                                <Unlock className="h-3 w-3" aria-hidden="true" />
                                <span>Desbloquear</span>
                              </>
                            ) : (
                              <>
                                <Lock className="h-3 w-3" aria-hidden="true" />
                                <span>Bloquear</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
