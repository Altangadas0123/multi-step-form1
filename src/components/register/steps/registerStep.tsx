// registerStep.tsx
import { StepPersonal } from "./StepPersonal";
import { StepSecurity } from "./StepSecurity";
import { StepProfile } from "./StepProfile";
import { StepSuccess } from "./StepSuccess";
import type {
  PersonalInfo,
  ProfileInfo,
  SecurityInfo,
} from "@/schema/register.schema";

type RegisterStepProps = {
  step: number;
  personalValues: PersonalInfo;
  personalErrors: Partial<Record<keyof PersonalInfo, string>>;
  onPersonalChange: (field: keyof PersonalInfo, value: string) => void;
  securityValues: SecurityInfo;
  securityErrors: Partial<Record<keyof SecurityInfo, string>>;
  onSecurityChange: (field: keyof SecurityInfo, value: string) => void;
  profileValues: ProfileInfo;
  profileErrors: Partial<Record<keyof ProfileInfo, string>>;
  onProfileChange: (field: keyof ProfileInfo, value: string) => void;
};

export const RegisterStep = ({
  step,
  personalValues,
  personalErrors,
  onPersonalChange,
  securityValues,
  securityErrors,
  onSecurityChange,
  profileValues,
  profileErrors,
  onProfileChange,
}: RegisterStepProps) => {
  switch (step) {
    case 1:
      return (
        <StepPersonal
          values={personalValues}
          errors={personalErrors}
          onChange={onPersonalChange}
        />
      );

    case 2:
      return (
        <StepSecurity
          values={securityValues}
          errors={securityErrors}
          onChange={onSecurityChange}
        />
      );

    case 3:
      return (
        <StepProfile
          values={profileValues}
          errors={profileErrors}
          onChange={onProfileChange}
        />
      );

    case 4:
      return <StepSuccess />;

    default:
      return null;
  }
};