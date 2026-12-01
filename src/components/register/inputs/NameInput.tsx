import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";

type NameInputProps = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

export const NameInput = ({
  id,
  label,
  placeholder,
  value,
  error,
  onChange,
}: NameInputProps) => {
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>

      <Input
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
        aria-invalid={!!error}
      />

      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
};