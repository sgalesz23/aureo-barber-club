import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Mail,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Unlock,
  User,
  XCircle,
} from 'lucide-react';
import { BARBERS, formatIsoReadable, toLocalIsoDate } from '../data/grStudiosData';
import { type BookingStatus, useBookingStore } from '../context/BookingContext';
import { MonthlyCalendar } from './MonthlyCalendar';
import { GrLogoBadge } from './GrLogoBadge';

const ADMIN_PASSCODE = 'GRSTUDIO2026';
const ADMIN_SESSION_KEY = 'gr_admin_auth_v1';

interface AdminDashboardProps {
  onBackToSite: () => void;
  onOpenNewBooking: () => void;
}

const STATUS_BADGE: Record<BookingStatus, { label: string; classes: string }> = {
  confirmada: {
    label: 'Confirmada',
    classes: 'border-[#10B981]/35 bg-[#10B981]/15 text-[#10B981]',
  },
  completada: {
    label: 'Completada',
    classes: 'border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#D4AF37]',
  },
  cancelada: {
    label: 'Cancelada',
    classes: 'border-[#EF4444]/35 bg-[#EF4444]/15 text-[#EF4444]',
  },
};

export function AdminDashboard({ onBackToSite, onOpenNewBooking }: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === ADMIN_PASSCODE) {
      setAuthError('');
      setPasswordInput('');
      setAuthenticated(true);
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      } catch {
        // ignore storage errors
      }
    } else {
      setAuthError('Contraseña incorrecta. Verifica e intenta nuevamente.');
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setPasswordInput('');
    setAuthError('');
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore storage errors
    }
    onBackToSite();
  };

  const todayIso = toLocalIsoDate(new Date());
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

  const [manageDate, setManageDate] = useState(todayIso);
  const [manageBarberId, setManageBarberId] = useState(BARBERS[0].id);
  const [newSlotInput, setNewSlotInput] = useState('23:00');
  const [slotFeedback, setSlotFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [blockReason, setBlockReason] = useState('Pausa / Evento privado');

  const confirmedCount = bookings.filter((b) => b.status === 'confirmada').length;
  const completedCount = bookings.filter((b) => b.status === 'completada').length;
  const projectedRevenue = bookings
    .filter((b) => b.status !== 'cancelada')
    .reduce((acc, b) => acc + b.servicePrice, 0);
  const todayFreeTotal = BARBERS.reduce(
    (acc, barber) => acc + getDayAvailableCount(todayIso, barber.id),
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

  if (!authenticated) {
    return (
      <div className="relative z-10 flex min-h-screen items-center justify-center bg-[#070707] px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="glass-panel w-full max-w-md rounded-[2rem] border border-[#D4AF37]/30 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:p-9"
        >
          <div className="flex flex-col items-center text-center">
            <GrLogoBadge size="md" />
            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/12 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#D4AF37] uppercase">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Acceso restringido
            </span>
            <h1 className="mt-3 font-serif text-3xl font-semibold text-[#FFFFFF]">
              Panel Administrativo
            </h1>
            <p className="mt-1.5 text-xs text-[#A1A1AA]">
              Ingresa la contraseña de administración de GR Studios Barbería.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-xs text-[#A1A1AA]">
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  autoFocus
                  placeholder="••••••••••••"
                  className="w-full rounded-2xl border border-white/15 bg-[#070707] py-3 pr-11 pl-4 font-mono text-sm text-[#FFFFFF] placeholder:text-[#A1A1AA]/50 focus:border-[#D4AF37] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#A1A1AA] hover:text-[#D4AF37]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <p role="alert" className="text-xs font-medium text-[#EF4444]">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="btn-press btn-gold w-full cursor-pointer rounded-full px-6 py-3.5 text-sm font-bold text-[#070707]"
            >
              Ingresar al Panel
            </button>

            <button
              type="button"
              onClick={onBackToSite}
              className="btn-press flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/15 bg-transparent px-6 py-3 text-xs font-medium text-[#A1A1AA] hover:border-white/30 hover:text-[#FFFFFF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Volver a la Web</span>
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative z-10 min-h-screen bg-[#070707] px-4 pt-6 pb-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Top Admin Header */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#D4AF37]/25 bg-[#121214]/95 p-5 backdrop-blur-xl sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-center gap-3.5">
            <GrLogoBadge size="sm" />
            <div>
              <h1 className="font-serif text-2xl font-semibold text-[#FFFFFF]">
                Panel de Administración · GR Studios
              </h1>
              <p className="text-xs text-[#A1A1AA]">
                Gestión de reservas, clientes y bloques horarios (9:00 a.m. – 12:00 a.m.)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenNewBooking}
              className="btn-press btn-gold inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold text-[#070707]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Ir a Reservar</span>
            </button>

            <button
              type="button"
              onClick={resetDemoData}
              className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#070707] px-4 py-2.5 text-xs font-medium text-[#A1A1AA] hover:border-white/35 hover:text-[#FFFFFF]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restaurar Demo</span>
            </button>

            <button
              type="button"
              onClick={onBackToSite}
              className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#070707] px-4 py-2.5 text-xs font-semibold text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070707]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Volver a la Web</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              title="Cerrar sesión administrativa"
              className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EF4444]/35 bg-[#EF4444]/10 px-4 py-2.5 text-xs font-semibold text-[#EF4444] hover:bg-[#EF4444] hover:text-[#FFFFFF]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        </div>

        {/* KPI Summary */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-5">
            <p className="text-xs text-[#A1A1AA]">Citas Confirmadas</p>
            <p className="mt-2 font-serif text-3xl font-bold text-[#FFFFFF] tabular-nums">
              {confirmedCount}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-5">
            <p className="text-xs text-[#A1A1AA]">Completadas</p>
            <p className="mt-2 font-serif text-3xl font-bold text-[#D4AF37] tabular-nums">
              {completedCount}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-5">
            <p className="text-xs text-[#A1A1AA]">Ingresos Activos</p>
            <p className="mt-2 font-serif text-3xl font-bold text-[#D4AF37] tabular-nums">
              ${projectedRevenue}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#121214] p-5">
            <p className="text-xs text-[#A1A1AA]">Bloques Libres Hoy</p>
            <p className="mt-2 font-serif text-3xl font-bold text-[#10B981] tabular-nums">
              {todayFreeTotal}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Secciones de administración"
            className="inline-flex gap-1.5 rounded-full border border-white/12 bg-[#121214] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'reservas'}
              onClick={() => setActiveTab('reservas')}
              className={`relative cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === 'reservas' ? 'text-[#070707]' : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
              }`}
            >
              {activeTab === 'reservas' && (
                <motion.span
                  layoutId="admin-tab-pill"
                  transition={{ type: 'spring', duration: 0.38, bounce: 0.15 }}
                  className="absolute inset-0 rounded-full bg-[#D4AF37]"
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
                activeTab === 'horarios' ? 'text-[#070707]' : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
              }`}
            >
              {activeTab === 'horarios' && (
                <motion.span
                  layoutId="admin-tab-pill"
                  transition={{ type: 'spring', duration: 0.38, bounce: 0.15 }}
                  className="absolute inset-0 rounded-full bg-[#D4AF37]"
                />
              )}
              <span className="relative z-10">Calendario &amp; Bloques de Horas</span>
            </button>
          </div>
        </div>

        {/* TAB 1: BOOKINGS */}
        {activeTab === 'reservas' && (
          <div className="mt-6 space-y-5">
            <div className="grid gap-3 rounded-2xl border border-white/10 bg-[#121214] p-4 md:grid-cols-12">
              <div className="relative md:col-span-5">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar cliente, teléfono, email o código..."
                  className="w-full rounded-xl border border-white/12 bg-[#070707] py-2.5 pr-4 pl-10 text-sm text-[#FFFFFF] placeholder:text-[#A1A1AA]/60 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="md:col-span-3">
                <select
                  aria-label="Filtrar por estado"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'all' | BookingStatus)}
                  className="w-full rounded-xl border border-white/12 bg-[#070707] px-3.5 py-2.5 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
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
                  className="w-full rounded-xl border border-white/12 bg-[#070707] px-3.5 py-2.5 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="all">Todos los Barberos</option>
                  {BARBERS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredBookings.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-[#121214] p-12 text-center">
                <p className="font-serif text-xl text-[#FFFFFF]">
                  No hay reservas que coincidan con el filtro
                </p>
                <p className="mt-2 text-sm text-[#A1A1AA]">
                  Prueba limpiando el buscador o seleccionando otro estado.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                    setBarberFilter('all');
                  }}
                  className="btn-press mt-5 cursor-pointer rounded-full border border-white/20 bg-[#070707] px-5 py-2.5 text-xs font-semibold text-[#D4AF37]"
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
                      className="rounded-2xl border border-white/10 bg-[#121214] p-5 transition-colors hover:border-[#D4AF37]/40"
                    >
                      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="rounded-full bg-[#070707] px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-[#D4AF37] tabular-nums">
                              {booking.code}
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badge.classes}`}
                            >
                              {badge.label}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#FFFFFF] tabular-nums">
                              <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                              {booking.dateIso} · {booking.timeSlot}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                            <h3 className="flex items-center gap-1.5 font-serif text-xl font-semibold text-[#FFFFFF]">
                              <User className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                              {booking.clientName}
                            </h3>
                            <a
                              href={`tel:${booking.clientPhone}`}
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E4E4E7] hover:text-[#D4AF37] tabular-nums"
                            >
                              <Phone className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                              {booking.clientPhone}
                            </a>
                            {booking.clientEmail && (
                              <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                                <Mail className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                                {booking.clientEmail}
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-[#A1A1AA]">
                            <span className="font-semibold text-[#FFFFFF]">{booking.serviceName}</span>{' '}
                            (<span className="tabular-nums">${booking.servicePrice}</span> ·{' '}
                            {booking.serviceDuration}) con{' '}
                            <span className="font-medium text-[#D4AF37]">{booking.barberName}</span>
                          </p>

                          {booking.notes && (
                            <p className="rounded-xl border border-white/8 bg-[#070707] px-3 py-2 text-xs text-[#E4E4E7]">
                              Nota: {booking.notes}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {booking.status !== 'completada' && (
                            <button
                              type="button"
                              onClick={() => updateBookingStatus(booking.id, 'completada')}
                              className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3.5 py-2 text-xs font-semibold text-[#D4AF37] hover:bg-[#D4AF37]/25"
                            >
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Completar</span>
                            </button>
                          )}

                          {booking.status === 'cancelada' && (
                            <button
                              type="button"
                              onClick={() => updateBookingStatus(booking.id, 'confirmada')}
                              className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-[#070707] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF]"
                            >
                              <span>Reactivar</span>
                            </button>
                          )}

                          {booking.status !== 'cancelada' && (
                            <button
                              type="button"
                              onClick={() => updateBookingStatus(booking.id, 'cancelada')}
                              className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EF4444]/35 bg-[#EF4444]/12 px-3.5 py-2 text-xs font-semibold text-[#EF4444] hover:bg-[#EF4444]/22"
                            >
                              <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Cancelar y liberar</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => deleteBooking(booking.id)}
                            aria-label={`Eliminar reserva ${booking.code}`}
                            className="btn-press inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#070707] text-[#A1A1AA] hover:border-[#EF4444] hover:text-[#EF4444]"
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

        {/* TAB 2: SCHEDULE & BLOCKS */}
        {activeTab === 'horarios' && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-4">
              <div className="rounded-3xl border border-white/12 bg-[#121214] p-6">
                <h2 className="font-serif text-xl font-semibold text-[#FFFFFF]">
                  Añadir bloque de hora
                </h2>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  Agrega nuevos horarios disponibles al calendario de los clientes.
                </p>

                <form onSubmit={handleAddSlot} className="mt-4 flex gap-2">
                  <input
                    type="time"
                    value={newSlotInput}
                    onChange={(e) => setNewSlotInput(e.target.value)}
                    aria-label="Nueva hora de bloque"
                    className="flex-1 rounded-xl border border-white/15 bg-[#070707] px-3.5 py-2.5 font-mono text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="btn-press btn-gold inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-[#070707]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Añadir</span>
                  </button>
                </form>

                {slotFeedback && (
                  <p
                    className={`mt-2.5 text-xs font-medium ${
                      slotFeedback.ok ? 'text-[#10B981]' : 'text-[#EF4444]'
                    }`}
                  >
                    {slotFeedback.msg}
                  </p>
                )}

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="mb-3 font-mono text-xs font-semibold tracking-wider text-[#D4AF37] uppercase">
                    Bloques activos ({timeSlots.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map((slot) => (
                      <span
                        key={slot}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#070707] px-3 py-1.5 font-mono text-xs font-medium text-[#FFFFFF] tabular-nums"
                      >
                        {slot}
                        <button
                          type="button"
                          onClick={() => removeTimeSlot(slot)}
                          aria-label={`Quitar bloque ${slot}`}
                          className="cursor-pointer text-[#A1A1AA] hover:text-[#EF4444]"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/12 bg-[#121214] p-6 lg:col-span-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#FFFFFF]">
                    Control de Bloques por Día y Barbero
                  </h2>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Revisa quién reservó cada hora o bloquea/desbloquea turnos manualmente.
                  </p>
                </div>

                <input
                  type="text"
                  value={blockReason}
                  onChange={(e) => setBlockReason(e.target.value)}
                  aria-label="Motivo de bloqueo"
                  placeholder="Motivo de bloqueo"
                  className="rounded-xl border border-white/12 bg-[#070707] px-3.5 py-2 text-xs text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none sm:w-52"
                />
              </div>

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
                          ? 'border-[#D4AF37] bg-[#D4AF37] text-[#070707]'
                          : 'border-white/15 bg-[#070707] text-[#A1A1AA] hover:text-[#FFFFFF]'
                      }`}
                    >
                      {b.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between text-xs text-[#A1A1AA]">
                  <span>Fecha seleccionada:</span>
                  <span className="font-mono font-semibold text-[#D4AF37]">
                    {formatIsoReadable(manageDate)}
                  </span>
                </div>
                <MonthlyCalendar
                  selectedDate={manageDate}
                  onSelectDate={setManageDate}
                  barberId={manageBarberId}
                  allowPast
                />
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {timeSlots.map((slot) => {
                  const info = getSlotAvailability(manageDate, manageBarberId, slot);

                  return (
                    <div
                      key={slot}
                      className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${
                        info.status === 'booked'
                          ? 'border-[#EF4444]/35 bg-[#EF4444]/10'
                          : info.status === 'blocked'
                            ? 'border-white/12 bg-[#070707]/50'
                            : 'border-[#10B981]/30 bg-[#070707]/85'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                          <span className="font-mono text-base font-semibold text-[#FFFFFF] tabular-nums">
                            {slot}
                          </span>
                        </div>
                        {info.status === 'booked' && info.booking ? (
                          <div className="mt-1 text-xs">
                            <p className="font-semibold text-[#FFFFFF]">
                              {info.booking.clientName} ({info.booking.code})
                            </p>
                            <p className="text-[#A1A1AA]">
                              {info.booking.serviceName} · {info.booking.clientPhone}
                            </p>
                          </div>
                        ) : info.status === 'blocked' ? (
                          <p className="mt-1 text-xs text-[#A1A1AA]">
                            Bloqueado: {info.blockReason}
                          </p>
                        ) : (
                          <p className="mt-1 text-xs text-[#10B981]">Disponible para clientes</p>
                        )}
                      </div>

                      <div>
                        {info.status === 'booked' && info.booking ? (
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(info.booking!.id, 'cancelada')}
                            className="btn-press cursor-pointer rounded-full border border-[#EF4444]/40 bg-[#070707] px-3 py-1.5 text-[11px] font-semibold text-[#EF4444] hover:bg-[#EF4444] hover:text-[#FFFFFF]"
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
                                ? 'border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981]'
                                : 'border-white/20 bg-[#121214] text-[#FFFFFF] hover:border-[#D4AF37]'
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
