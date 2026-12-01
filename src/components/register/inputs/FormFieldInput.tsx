import type { ComponentProps, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";

type FormFieldInputProps = Omit<ComponentProps<"input">, "onChange"> & {
  id: string;
  label: string;
  icon: LucideIcon;
  error?: string;
  hint?: string;
  rightSlot?: ReactNode;
  onChange: (value: string) => void;
};

export const FormFieldInput = ({
  id,
  label,
  icon: Icon,
  error,
  hint,
  rightSlot,
  onChange,
  className = "",
  ...props
}: FormFieldInputProps) => {
  return (
    <Field className="gap-1.5">
      <FieldLabel
        htmlFor={id}
        className={error ? "text-[#FFADC3]" : "text-[#FAF5FF]"}
      >
        {label}
      </FieldLabel>

      <div className="relative">
        <Icon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#45556C]" />
        <Input
          id={id}
          aria-invalid={!!error}
          onChange={(e) => onChange(e.target.value)}
          className={`h-11 rounded-lg border bg-[#1A1025]/85 pl-10 text-[#FAF5FF] shadow-none ring-0 placeholder:text-[#FAF5FF]/40 placeholder:opacity-100 focus-visible:ring-0 aria-invalid:ring-0 ${
            rightSlot ? "pr-10" : "pr-3.5"
          } ${
            error
              ? "border-[#E7000B] focus-visible:border-[#E7000B] aria-invalid:border-[#E7000B]"
              : "border-white/20 focus-visible:border-[#BE94FD]"
          } ${className}`}
          {...props}
        />
        {rightSlot}
      </div>

      {error && (
        <FieldError className="text-xs text-[#FFADC3]">{error}</FieldError>
      )}
      {hint && <p className="text-xs text-[#FAF5FF]/70">{hint}</p>}
    </Field>
  );
};
