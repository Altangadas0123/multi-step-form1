"use client";

import { useState } from "react";
import {
  INITIAL_PERSONAL,
  INITIAL_PROFILE,
  INITIAL_SECURITY,
} from "@/constants/steps";
import {
  personalInfoSchema,
  profileSchema,
  securitySchema,
  type PersonalInfo,
  type ProfileInfo,
  type SecurityInfo,
} from "@/schema/register.schema";
import type { z } from "zod";

type ErrorMap<T> = Partial<Record<keyof T, string>>;

const extractIssues = <T extends object>(result: z.ZodSafeParseResult<T>): ErrorMap<T> => {
  if (result.success) return {};
  const map: ErrorMap<T> = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof T;
    if (!map[key]) map[key] = issue.message;
  }
  return map;
};

export const useRegisterForm = () => {
  const [step, setStep] = useState(1);

  const [personalValues, setPersonalValues] = useState<PersonalInfo>(INITIAL_PERSONAL);
  const [personalErrors, setPersonalErrors] = useState<ErrorMap<PersonalInfo>>({});

  const [securityValues, setSecurityValues] = useState<SecurityInfo>(INITIAL_SECURITY);
  const [securityErrors, setSecurityErrors] = useState<ErrorMap<SecurityInfo>>({});

  const [profileValues, setProfileValues] = useState<ProfileInfo>(INITIAL_PROFILE);
  const [profileErrors, setProfileErrors] = useState<ErrorMap<ProfileInfo>>({});

  const handlePersonalChange = (field: keyof PersonalInfo, value: string) => {
    setPersonalValues((prev) => ({ ...prev, [field]: value }));
    if (personalErrors[field]) {
      const res = personalInfoSchema.shape[field].safeParse(value);
      setPersonalErrors((prev) => ({
        ...prev,
        [field]: res.success ? undefined : res.error.issues[0]?.message,
      }));
    }
  };

  const handlePersonalBlur = (field: keyof PersonalInfo) => {
    const res = personalInfoSchema.shape[field].safeParse(personalValues[field]);
    setPersonalErrors((prev) => ({
      ...prev,
      [field]: res.success ? undefined : res.error.issues[0]?.message,
    }));
  };

  const handleSecurityChange = (field: keyof SecurityInfo, value: string) => {
    const next = { ...securityValues, [field]: value };
    setSecurityValues(next);

    if (field === "password") {
      const passRes = securitySchema.shape.password.safeParse(value);
      setSecurityErrors((prev) => ({
        ...prev,
        password: passRes.success ? undefined : passRes.error.issues[0]?.message,
        confirmPassword:
          next.confirmPassword && value === next.confirmPassword
            ? undefined
            : prev.confirmPassword,
      }));
    } else {
      setSecurityErrors((prev) => ({
        ...prev,
        confirmPassword: value === next.password ? undefined : "Passwords do not match.",
      }));
    }
  };

  const handleSecurityBlur = (field: keyof SecurityInfo) => {
    if (field === "password") {
      const res = securitySchema.shape.password.safeParse(securityValues.password);
      setSecurityErrors((prev) => ({
        ...prev,
        password: res.success ? undefined : res.error.issues[0]?.message,
      }));
    } else {
      setSecurityErrors((prev) => ({
        ...prev,
        confirmPassword: !securityValues.confirmPassword
          ? "Enter your password again."
          : securityValues.password !== securityValues.confirmPassword
            ? "Passwords do not match."
            : undefined,
      }));
    }
  };

  const handleProfileChange = <K extends keyof ProfileInfo>(
    field: K,
    value: ProfileInfo[K]
  ) => {
    setProfileValues((prev) => ({ ...prev, [field]: value }));
    if (profileErrors[field]) {
      const res = profileSchema.shape[field].safeParse(value);
      setProfileErrors((prev) => ({
        ...prev,
        [field]: res.success ? undefined : res.error.issues[0]?.message,
      }));
    }
  };

  const handleProfileBlur = (field: keyof ProfileInfo) => {
    const res = profileSchema.shape[field].safeParse(profileValues[field]);
    setProfileErrors((prev) => ({
      ...prev,
      [field]: res.success ? undefined : res.error.issues[0]?.message,
    }));
  };

  const handleRestart = () => {
    setPersonalValues(INITIAL_PERSONAL);
    setPersonalErrors({});
    setSecurityValues(INITIAL_SECURITY);
    setSecurityErrors({});
    setProfileValues(INITIAL_PROFILE);
    setProfileErrors({});
    setStep(1);
  };

  const next = () => {
    if (step === 1) {
      const res = personalInfoSchema.safeParse(personalValues);
      if (!res.success) return setPersonalErrors(extractIssues(res));
      setPersonalValues(res.data);
      setPersonalErrors({});
    }

    if (step === 2) {
      const res = securitySchema.safeParse(securityValues);
      if (!res.success) return setSecurityErrors(extractIssues(res));
      setSecurityErrors({});
    }

    if (step === 3) {
      const res = profileSchema.safeParse(profileValues);
      if (!res.success) return setProfileErrors(extractIssues(res));
      setProfileErrors({});
    }

    setStep((s) => Math.min(s + 1, 4));
  };

  const back = () => setStep((s) => Math.max(s - 1, 1));

  return {
    step,
    personalValues,
    personalErrors,
    handlePersonalChange,
    handlePersonalBlur,
    securityValues,
    securityErrors,
    handleSecurityChange,
    handleSecurityBlur,
    profileValues,
    profileErrors,
    handleProfileChange,
    handleProfileBlur,
    handleRestart,
    next,
    back,
  };
};
