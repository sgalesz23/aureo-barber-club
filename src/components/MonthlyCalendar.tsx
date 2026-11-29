import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getMonthGrid } from '../data/grStudiosData';
import { useBookingStore } from '../context/BookingContext';

interface MonthlyCalendarProps {
  selectedDate: string;
  onSelectDate: (iso: string) => void;
  barberId: string;
  allowPast?: boolean;
}

const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

export function MonthlyCalendar({
  selectedDate,
  onSelectDate,
  barberId,
  allowPast = false,
}: MonthlyCalendarProps) {
  const { getDayAvailableCount } = useBookingStore();
  const today = useMemo(() => new Date(), []);

  const [viewYear, setViewYear] = useState(() => {
    const [y] = selectedDate.split('-').map(Number);
    return y || today.getFullYear();
  });
  const [viewMonth, setViewMonth] = useState(() => {
    const [, m] = selectedDate.split('-').map(Number);
    return m ? m - 1 : today.getMonth();
  });

  const { monthLabel, cells } = useMemo(
    () => getMonthGrid(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const isAtCurrentMonth =
    viewYear === today.getFullYear() && viewMonth === today.getMonth();

  const goPrevMonth = () => {
    if (!allowPast && isAtCurrentMonth) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div className="rounded-3xl border border-white/12 bg-[#070707]/85 p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-serif text-xl font-semibold text-[#FFFFFF] capitalize">
          {monthLabel}
        </h3>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrevMonth}
            disabled={!allowPast && isAtCurrentMonth}
            aria-label="Mes anterior"
            className="btn-press inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#121214] text-[#FFFFFF] hover:border-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNextMonth}
            aria-label="Mes siguiente"
            className="btn-press inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#121214] text-[#FFFFFF] hover:border-[#D4AF37]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mb-2 grid grid-cols-7 gap-1.5 text-center">
        {WEEKDAYS.map((day) => (
          <span
            key={day}
            className="py-1 font-mono text-[10px] font-semibold tracking-wider text-[#A1A1AA] uppercase"
          >
            {day}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((cell, idx) => {
          if (!cell) {
            return <div key={`empty-${idx}`} className="aspect-square sm:aspect-[4/3.4]" />;
          }

          const disabled = !allowPast && cell.isPast;
          const active = selectedDate === cell.iso;
          const freeCount = getDayAvailableCount(cell.iso, barberId);

          return (
            <button
              key={cell.iso}
              type="button"
              disabled={disabled}
              onClick={() => onSelectDate(cell.iso)}
              aria-label={`${cell.iso}, ${freeCount} bloques disponibles`}
              className={`group relative flex flex-col items-center justify-center rounded-2xl border py-2 text-center transition-all sm:py-2.5 ${
                disabled
                  ? 'cursor-not-allowed border-transparent bg-transparent text-[#A1A1AA]/25'
                  : active
                    ? 'btn-press cursor-pointer border-[#D4AF37] bg-[#D4AF37] text-[#070707] shadow-[0_8px_22px_rgba(212,175,55,0.42)]'
                    : 'btn-press cursor-pointer border-white/10 bg-[#121214]/90 text-[#FFFFFF] hover:border-[#D4AF37]/60'
              }`}
            >
              <span className="font-sans text-sm font-bold tabular-nums sm:text-base">
                {cell.dayNum}
              </span>

              {!disabled && (
                <span
                  className={`mt-0.5 font-mono text-[9px] font-semibold tabular-nums ${
                    active
                      ? 'text-[#070707]'
                      : freeCount > 0
                        ? 'text-[#10B981]'
                        : 'text-[#EF4444]'
                  }`}
                >
                  {freeCount > 0 ? `${freeCount} lib` : 'Lleno'}
                </span>
              )}

              {cell.isToday && !active && (
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#D4AF37]"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
