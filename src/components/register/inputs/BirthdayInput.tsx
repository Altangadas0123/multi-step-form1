"use client";

import { useMemo, useState } from "react";
import { Calendar } from "lucide-react";
import { Field, FieldError, FieldLabel } from "../../ui/field";
import { getMaxBirthdayDate } from "@/schema/register.schema";
import { BirthdayCalendar } from "./BirthdayCalendar";

type BirthdayInputProps = {
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
};

export const BirthdayInput = ({
  value,
  error,
  onChange,
  onBlur,
}: BirthdayInputProps) => {
  const maxAllowedDate = useMemo(() => getMaxBirthdayDate(), []);
  const [open, setOpen] = useState(false);

  const selectedDate = useMemo(() => {
    const [y, m, d] = value.split("-").map(Number);
    return y && m && d ? new Date(y, m - 1, d) : null;
  }, [value]);

  const displayLabel = selectedDate
    ? selectedDate.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Choose your birthday";

  return (
    <Field className="relative gap-1.5">
      <FieldLabel
        htmlFor="dateOfBirth"
        className={error ? "text-[#FFADC3]" : "text-[#FAF5FF]"}
      >
        Date of birth
      </FieldLabel>

      <button
        id="dateOfBirth"
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onBlur={() => {
          setTimeout(() => {
            setOpen(false);
            onBlur?.();
          }, 120);
        }}
        aria-invalid={!!error}
        className={`flex h-11 w-full items-center gap-3 rounded-lg border bg-[#1A1025]/85 px-3.5 text-left text-sm transition ${
          error
            ? "border-[#E7000B]"
            : open
              ? "border-[#BE94FD]"
              : "border-white/20"
        }`}
      >
        <Calendar className="h-4 w-4 shrink-0 text-[#45556C]" />
        <span className={selectedDate ? "text-[#FAF5FF]" : "text-[#FAF5FF]/40"}>
          {displayLabel}
        </span>
      </button>

      {error ? (
        <FieldError className="text-xs text-[#FFADC3]">{error}</FieldError>
      ) : (
        <p className="text-xs text-[#FAF5FF]/70">
          You must be 13 or older to join.
        </p>
      )}

      {open && (
        <BirthdayCalendar
          selectedDate={selectedDate}
          maxAllowedDate={maxAllowedDate}
          onSelect={(formatted) => {
            onChange(formatted);
            setOpen(false);
            onBlur?.();
          }}
        />
      )}
    </Field>
  );
};
