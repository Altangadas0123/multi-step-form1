import { EmailInput, NameInput } from "../inputs";
import type { PersonalInfo } from "@/schema/register.schema";

type StepPersonalProps = {
  values: PersonalInfo;
  errors: Partial<Record<keyof PersonalInfo, string>>;
  onChange: (field: keyof PersonalInfo, value: string) => void;
};

export const StepPersonal = ({
  values,
  errors,
  onChange,
}: StepPersonalProps) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <NameInput
          id="firstName"
          label="First name"
          placeholder="First name"
          value={values.firstName}
          error={errors.firstName}
          onChange={(value) => onChange("firstName", value)}
        />

        <NameInput
          id="lastName"
          label="Last name"
          placeholder="Last name"
          value={values.lastName}
          error={errors.lastName}
          onChange={(value) => onChange("lastName", value)}
        />
      </div>

      <EmailInput
        value={values.email}
        error={errors.email}
        onChange={(value) => onChange("email", value)}
      />
    </div>
  );
};