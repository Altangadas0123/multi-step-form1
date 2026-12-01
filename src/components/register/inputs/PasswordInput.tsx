"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { FormFieldInput } from "./FormFieldInput";

type PasswordInputProps = {
  id?: string;
  label?: string;
  placeholder?: string;
  value?: string;
  error?: string;
  autoFocus?: boolean;
  onChange?: (value: string) => void;
  onBlur?: () => void;
};

export const PasswordInput = ({
  id = "password",
  label = "Password",
  placeholder = "Create a strong password",
  value = "",
  onChange = () => {},
  ...props
}: PasswordInputProps) => {
  const [visible, setVisible] = useState(false);

  return (
    <FormFieldInput
      id={id}
      type={visible ? "text" : "password"}
      label={label}
      placeholder={placeholder}
      value={value}
      icon={Lock}
      autoComplete="new-password"
      onChange={onChange}
      rightSlot={
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#45556C] hover:text-[#FAF5FF]"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      }
      {...props}
    />
  );
};
