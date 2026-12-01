import { PasswordInput } from "../inputs";
import type { SecurityInfo } from "@/schema/register.schema";

type StepSecurityProps = {
  values: SecurityInfo;
  errors: Partial<Record<keyof SecurityInfo, string>>;
  onChange: (field: keyof SecurityInfo, value: string) => void;
  onBlur: (field: keyof SecurityInfo) => void;
};

export const StepSecurity = ({
  values,
  errors,
  onChange,
  onBlur,
}: StepSecurityProps) => {
  return (
    <div className="flex flex-col gap-4">
      <PasswordInput
        id="password"
        label="Password"
        placeholder="Create a strong password"
        value={values.password}
        error={errors.password}
        autoFocus
        onChange={(value) => onChange("password", value)}
        onBlur={() => onBlur("password")}
      />

      <PasswordInput
        id="confirmPassword"
        label="Confirm password"
        placeholder="Enter your password again"
        value={values.confirmPassword}
        error={errors.confirmPassword}
        onChange={(value) => onChange("confirmPassword", value)}
        onBlur={() => onBlur("confirmPassword")}
      />
    </div>
  );
};