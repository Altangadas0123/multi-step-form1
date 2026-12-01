// PhoneNumberInput.tsx
import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";

type PhoneNumberInputProps = {
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

export const PhoneNumberInput = ({
  value,
  error,
  onChange,
}: PhoneNumberInputProps) => {
  return (
    <Field>
      <FieldLabel htmlFor="phoneNumber" className={error ? "text-red-400" : ""}>
        Phone number
      </FieldLabel>

      <Input
        id="phoneNumber"
        type="tel"
        placeholder="99112233"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="tel"
        aria-invalid={!!error}
        className={error ? "border-red-500" : ""}
      />

      {error && <FieldError className="text-red-400">{error}</FieldError>}
    </Field>
  );
};