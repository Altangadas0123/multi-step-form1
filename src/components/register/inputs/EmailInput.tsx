import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";

type EmailInputProps = {
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

export const EmailInput = ({
  value,
  error,
  onChange,
}: EmailInputProps) => {
  return (
    <Field>
      <FieldLabel htmlFor="email">Email</FieldLabel>

      <Input
        id="email"
        type="email"
        placeholder="Enter your email"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="email"
        aria-invalid={!!error}
      />

      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
};