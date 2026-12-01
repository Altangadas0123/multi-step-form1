import { EmailInput, NameInput } from "../inputs";
import type { PersonalInfo } from "@/schema/register.schema";

type StepPersonalProps = {
  values: PersonalInfo;
  errors: Partial<Record<keyof PersonalInfo, string>>;
  onChange: (field: keyof PersonalInfo, value: string) => void;
  onBlur: (field: keyof PersonalInfo) => void;
};

export const StepPersonal = ({
  values,
  errors,
  onChange,
  onBlur,
}: StepPersonalProps) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <NameInput
          id="firstName"
          label="First name"
          placeholder="e.g. Alex"
          value={values.firstName}
          error={errors.firstName}
          autoFocus
          onChange={(value) => onChange("firstName", value)}
          onBlur={() => onBlur("firstName")}
        />

        <NameInput
          id="lastName"
          label="Last name"
          placeholder="e.g. Morgan"
          value={values.lastName}
          error={errors.lastName}
          onChange={(value) => onChange("lastName", value)}
          onBlur={() => onBlur("lastName")}
        />
      </div>

      <EmailInput
        value={values.email}
        error={errors.email}
        onChange={(value) => onChange("email", value)}
        onBlur={() => onBlur("email")}
      />
    </div>
  );
};