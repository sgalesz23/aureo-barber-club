import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getMonthGrid } from '../data/aureoData';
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
    <div className="rounded-3xl border border-[#F3E9D2]/12 bg-[#0B1914]/65 p-4 sm:p-5">
      {/* Month Navigation Header */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-serif text-lg font-semibold text-[#FAF8F5] capitalize">
          {monthLabel}
        </h3>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrevMonth}
            disabled={!allowPast && isAtCurrentMonth}
            aria-label="Mes anterior"
            className="btn-press inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/15 bg-[#13261F] text-[#FAF8F5] hover:border-[#E85D3F] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNextMonth}
            aria-label="Mes siguiente"
            className="btn-press inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/15 bg-[#13261F] text-[#FAF8F5] hover:border-[#E85D3F]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Weekday Labels */}
      <div className="mb-2 grid grid-cols-7 gap-1.5 text-center">
        {WEEKDAYS.map((day) => (
          <span
            key={day}
            className="py-1 text-[11px] font-semibold tracking-wider text-[#9DB2A8] uppercase"
          >
            {day}
          </span>
        ))}
      </div>

      {/* Full Month Day Cells */}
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
                  ? 'cursor-not-allowed border-transparent bg-transparent text-[#9DB2A8]/30'
                  : active
                    ? 'btn-press cursor-pointer border-[#E85D3F] bg-[#E85D3F] text-[#FAF8F5] shadow-[0_8px_20px_rgba(232,93,63,0.4)]'
                    : 'btn-press cursor-pointer border-[#F3E9D2]/10 bg-[#13261F]/70 text-[#FAF8F5] hover:border-[#E85D3F]/60'
              }`}
            >
              <span className="font-serif text-sm font-semibold tabular-nums sm:text-base">
                {cell.dayNum}
              </span>

              {!disabled && (
                <span
                  className={`mt-0.5 text-[9px] font-semibold tabular-nums ${
                    active
                      ? 'text-[#FAF8F5]'
                      : freeCount > 0
                        ? 'text-[#34D399]'
                        : 'text-[#E85D3F]'
                  }`}
                >
                  {freeCount > 0 ? `${freeCount} lib` : 'Lleno'}
                </span>
              )}

              {cell.isToday && !active && (
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#E85D3F]"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
