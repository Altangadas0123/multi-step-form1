"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatIsoDate } from "@/schema/register.schema";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

type BirthdayCalendarProps = {
  selectedDate: Date | null;
  maxAllowedDate: Date;
  onSelect: (formatted: string) => void;
};

export const BirthdayCalendar = ({
  selectedDate,
  maxAllowedDate,
  onSelect,
}: BirthdayCalendarProps) => {
  const maxYear = maxAllowedDate.getFullYear();
  const maxMonth = maxAllowedDate.getMonth();
  const maxDay = maxAllowedDate.getDate();

  const [viewYear, setViewYear] = useState(selectedDate?.getFullYear() ?? maxYear);
  const [viewMonth, setViewMonth] = useState(selectedDate?.getMonth() ?? maxMonth);

  const isDayDisabled = (day: number) =>
    new Date(viewYear, viewMonth, day) > maxAllowedDate;

  const isMonthDisabled = (month: number) =>
    new Date(viewYear, month, 1) > maxAllowedDate;

  const shiftMonth = (delta: -1 | 1) => {
    if (delta === 1 && viewYear === maxYear && viewMonth >= maxMonth) return;
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const years = Array.from({ length: 100 }, (_, i) => maxYear - i);

  return (
    <div
      onMouseDown={(e) => e.preventDefault()}
      className="top-full left-0 z-30 mt-2 w-72 rounded-xl border border-white/20 bg-[#1A1025] p-3.5 text-[#FAF5FF] shadow-xl"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => shiftMonth(-1)}
          className="rounded-lg p-1.5 text-[#FAF5FF]/80 hover:bg-white/10"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-1.5">
          <select
            value={viewMonth}
            onChange={(e) => {
              const m = Number(e.target.value);
              if (!isMonthDisabled(m)) setViewMonth(m);
            }}
            className="rounded-md border border-white/20 bg-[#261736] px-2 py-1 text-xs font-medium text-[#FAF5FF] outline-none"
          >
            {MONTHS.map((label, idx) => (
              <option key={label} value={idx} disabled={isMonthDisabled(idx)}>
                {label}
              </option>
            ))}
          </select>

          <select
            value={viewYear}
            onChange={(e) => {
              const yr = Number(e.target.value);
              setViewYear(yr);
              if (yr === maxYear && viewMonth > maxMonth) setViewMonth(maxMonth);
            }}
            className="rounded-md border border-white/20 bg-[#261736] px-2 py-1 text-xs font-medium text-[#FAF5FF] outline-none"
          >
            {years.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => shiftMonth(1)}
          disabled={viewYear === maxYear && viewMonth >= maxMonth}
          className="rounded-lg p-1.5 text-[#FAF5FF]/80 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-1.5 grid grid-cols-7 text-center text-xs text-[#FAF5FF]/60">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-1 font-medium">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {Array.from({ length: firstDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} className="h-8" />
        ))}

        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const disabled = isDayDisabled(day);
          const isSelected =
            selectedDate?.getFullYear() === viewYear &&
            selectedDate?.getMonth() === viewMonth &&
            selectedDate?.getDate() === day;
          const isMaxDay =
            viewYear === maxYear && viewMonth === maxMonth && day === maxDay;

          return (
            <button
              key={day}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(formatIsoDate(new Date(viewYear, viewMonth, day)))}
              className={`h-8 rounded-lg font-medium transition ${
                disabled
                  ? "cursor-not-allowed text-[#FAF5FF]/20"
                  : isSelected
                    ? "bg-[#BE94FD] text-[#1E1029]"
                    : isMaxDay
                      ? "border border-white/60 text-[#FAF5FF] hover:bg-white/10"
                      : "text-[#FAF5FF] hover:bg-white/10"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
};
