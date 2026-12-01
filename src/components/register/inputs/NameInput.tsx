import { User } from "lucide-react";
import { FormFieldInput } from "./FormFieldInput";

type NameInputProps = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  autoFocus?: boolean;
  onChange: (value: string) => void;
  onBlur?: () => void;
};

export const NameInput = (props: NameInputProps) => (
  <FormFieldInput icon={User} autoComplete="off" {...props} />
);
