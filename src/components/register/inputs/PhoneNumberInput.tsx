import { Phone } from "lucide-react";
import { FormFieldInput } from "./FormFieldInput";

type PhoneNumberInputProps = {
  value: string;
  error?: string;
  autoFocus?: boolean;
  onChange: (value: string) => void;
  onBlur?: () => void;
};

export const PhoneNumberInput = (props: PhoneNumberInputProps) => (
  <FormFieldInput
    id="phoneNumber"
    type="tel"
    label="Phone number"
    placeholder="99112233"
    icon={Phone}
    autoComplete="tel"
    {...props}
  />
);
