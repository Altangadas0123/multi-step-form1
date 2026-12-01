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
  onPersonalBlur: (field: keyof PersonalInfo) => void;
  securityValues: SecurityInfo;
  securityErrors: Partial<Record<keyof SecurityInfo, string>>;
  onSecurityChange: (field: keyof SecurityInfo, value: string) => void;
  onSecurityBlur: (field: keyof SecurityInfo) => void;
  profileValues: ProfileInfo;
  profileErrors: Partial<Record<keyof ProfileInfo, string>>;
  onProfileChange: <K extends keyof ProfileInfo>(
    field: K,
    value: ProfileInfo[K]
  ) => void;
  onProfileBlur: (field: keyof ProfileInfo) => void;
  onRestart: () => void;
};

export const RegisterStep = ({
  step,
  personalValues,
  personalErrors,
  onPersonalChange,
  onPersonalBlur,
  securityValues,
  securityErrors,
  onSecurityChange,
  onSecurityBlur,
  profileValues,
  profileErrors,
  onProfileChange,
  onProfileBlur,
  onRestart,
}: RegisterStepProps) => {
  switch (step) {
    case 1:
      return (
        <StepPersonal
          values={personalValues}
          errors={personalErrors}
          onChange={onPersonalChange}
          onBlur={onPersonalBlur}
        />
      );

    case 2:
      return (
        <StepSecurity
          values={securityValues}
          errors={securityErrors}
          onChange={onSecurityChange}
          onBlur={onSecurityBlur}
        />
      );

    case 3:
      return (
        <StepProfile
          values={profileValues}
          errors={profileErrors}
          onChange={onProfileChange}
          onBlur={onProfileBlur}
        />
      );

    case 4:
      return <StepSuccess onRestart={onRestart} />;

    default:
      return null;
  }
};