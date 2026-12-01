// StepSecurity.tsx
import { PasswordInput } from "../inputs";
import type { SecurityInfo } from "@/schema/register.schema";

type StepSecurityProps = {
  values: SecurityInfo;
  errors: Partial<Record<keyof SecurityInfo, string>>;
  onChange: (field: keyof SecurityInfo, value: string) => void;
};

export const StepSecurity = ({
  values,
  errors,
  onChange,
}: StepSecurityProps) => {
  return (
    <div className="flex flex-col gap-4">
      <PasswordInput
        id="password"
        label="Password"
        placeholder="Create a strong password"
        value={values.password}
        error={errors.password}
        onChange={(value) => onChange("password", value)}
      />

      <PasswordInput
        id="confirmPassword"
        label="Confirm password"
        placeholder="Enter your password again"
        value={values.confirmPassword}
        error={errors.confirmPassword}
        onChange={(value) => onChange("confirmPassword", value)}
      />
    </div>
  );
};