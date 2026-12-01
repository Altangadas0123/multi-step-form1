import { BirthdayInput, PhoneNumberInput, ProfilePhoto } from "../inputs";
import type { ProfileInfo } from "@/schema/register.schema";

type StepProfileProps = {
  values: ProfileInfo;
  errors: Partial<Record<keyof ProfileInfo, string>>;
  onChange: <K extends keyof ProfileInfo>(field: K, value: ProfileInfo[K]) => void;
  onBlur: (field: keyof ProfileInfo) => void;
};

export const StepProfile = ({
  values,
  errors,
  onChange,
  onBlur,
}: StepProfileProps) => {
  return (
    <div className="flex flex-col gap-4">
      <PhoneNumberInput
        value={values.phoneNumber}
        error={errors.phoneNumber}
        autoFocus
        onChange={(value) => onChange("phoneNumber", value)}
        onBlur={() => onBlur("phoneNumber")}
      />

      <BirthdayInput
        value={values.dateOfBirth}
        error={errors.dateOfBirth}
        onChange={(value) => onChange("dateOfBirth", value)}
        onBlur={() => onBlur("dateOfBirth")}
      />

      <ProfilePhoto
        value={values.profileImage}
        error={errors.profileImage}
        onChange={(file) => onChange("profileImage", file)}
      />
    </div>
  );
};