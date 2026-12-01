// StepProfile.tsx
import { BirthdayInput, PhoneNumberInput } from "../inputs";
import type { ProfileInfo } from "@/schema/register.schema";

type StepProfileProps = {
  values: ProfileInfo;
  errors: Partial<Record<keyof ProfileInfo, string>>;
  onChange: (field: keyof ProfileInfo, value: string) => void;
};

export const StepProfile = ({
  values,
  errors,
  onChange,
}: StepProfileProps) => {
  return (
    <div className="flex flex-col gap-4">
      <PhoneNumberInput
        value={values.phoneNumber}
        error={errors.phoneNumber}
        onChange={(value) => onChange("phoneNumber", value)}
      />

      <BirthdayInput
        value={values.dateOfBirth}
        error={errors.dateOfBirth}
        onChange={(value) => onChange("dateOfBirth", value)}
      />
    </div>
  );
};