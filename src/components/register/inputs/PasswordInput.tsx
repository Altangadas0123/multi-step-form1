"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";

type PasswordInputProps = {
  id?: string;
  label?: string;
  placeholder?: string;
  value?: string;
  error?: string;
  onChange?: (value: string) => void;
};

export const PasswordInput = ({
  id = "password",
  label = "Password",
  placeholder = "Create a strong password",
  value = "",
  error,
  onChange,
}: PasswordInputProps) => {
  const [visible, setVisible] = useState(false);

  return (
    <Field>
      <FieldLabel htmlFor={id} className={error ? "text-red-400" : ""}>
        {label}
      </FieldLabel>

      <div className="relative">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          autoComplete="new-password"
          aria-invalid={!!error}
          className={error ? "border-red-500 pr-10" : "pr-10"}
        />

        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      {error && <FieldError className="text-red-400">{error}</FieldError>}
    </Field>
  );
};