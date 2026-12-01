import { Mail } from "lucide-react";
import { FormFieldInput } from "./FormFieldInput";

type EmailInputProps = {
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
};

export const EmailInput = (props: EmailInputProps) => (
  <FormFieldInput
    id="email"
    type="email"
    label="Email address"
    placeholder="you@example.com"
    icon={Mail}
    autoComplete="email"
    hint="A little connection starts with the right address."
    {...props}
  />
);
