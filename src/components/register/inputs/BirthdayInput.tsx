// BirthdayInput.tsx
import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";

type BirthdayInputProps = {
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

export const BirthdayInput = ({
  value,
  error,
  onChange,
}: BirthdayInputProps) => {
  return (
    <Field>
      <FieldLabel htmlFor="dateOfBirth" className={error ? "text-red-400" : ""}>
        Date of birth
      </FieldLabel>

      <Input
        id="dateOfBirth"
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className={error ? "border-red-500" : ""}
      />

      {error && <FieldError className="text-red-400">{error}</FieldError>}
    </Field>
  );
};