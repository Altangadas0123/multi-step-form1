// RegisterForm.tsx
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LockKeyholeIcon } from "lucide-react";
import { Stepper } from "../stepper/Stepper";
import { RegisterStep } from "../steps/registerStep";
import {
  personalInfoSchema,
  profileSchema,
  securitySchema,
  type PersonalInfo,
  type ProfileInfo,
  type SecurityInfo,
} from "@/schema/register.schema";

export const RegisterForm = () => {
  const [step, setStep] = useState(1);

  const [personalValues, setPersonalValues] = useState<PersonalInfo>({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [personalErrors, setPersonalErrors] = useState<
    Partial<Record<keyof PersonalInfo, string>>
  >({});

  const [securityValues, setSecurityValues] = useState<SecurityInfo>({
    password: "",
    confirmPassword: "",
  });
  const [securityErrors, setSecurityErrors] = useState<
    Partial<Record<keyof SecurityInfo, string>>
  >({});

  const [profileValues, setProfileValues] = useState<ProfileInfo>({
    phoneNumber: "",
    dateOfBirth: "",
    profileImage: undefined,
  });
  const [profileErrors, setProfileErrors] = useState<
    Partial<Record<keyof ProfileInfo, string>>
  >({});

  const handlePersonalChange = (field: keyof PersonalInfo, value: string) => {
    setPersonalValues((prev) => ({ ...prev, [field]: value }));
    setPersonalErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSecurityChange = (field: keyof SecurityInfo, value: string) => {
    setSecurityValues((prev) => ({ ...prev, [field]: value }));
    setSecurityErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleProfileChange = (field: keyof ProfileInfo, value: string) => {
    setProfileValues((prev) => ({ ...prev, [field]: value }));
    setProfileErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const next = () => {
    if (step === 1) {
      const result = personalInfoSchema.safeParse(personalValues);
      if (!result.success) {
        const nextErrors: Partial<Record<keyof PersonalInfo, string>> = {};
        result.error.issues.forEach((issue) => {
          const field = issue.path[0] as keyof PersonalInfo;
          nextErrors[field] = issue.message;
        });
        setPersonalErrors(nextErrors);
        return;
      }
      setPersonalValues(result.data);
      setPersonalErrors({});
    }

    if (step === 2) {
      const result = securitySchema.safeParse(securityValues);
      if (!result.success) {
        const nextErrors: Partial<Record<keyof SecurityInfo, string>> = {};
        result.error.issues.forEach((issue) => {
          const field = issue.path[0] as keyof SecurityInfo;
          nextErrors[field] = issue.message;
        });
        setSecurityErrors(nextErrors);
        return;
      }
      setSecurityErrors({});
    }

    if (step === 3) {
      const result = profileSchema.safeParse(profileValues);
      if (!result.success) {
        const nextErrors: Partial<Record<keyof ProfileInfo, string>> = {};
        result.error.issues.forEach((issue) => {
          const field = issue.path[0] as keyof ProfileInfo;
          nextErrors[field] = issue.message;
        });
        setProfileErrors(nextErrors);
        return;
      }
      setProfileErrors({});
    }

    setStep((s) => Math.min(s + 1, 4));
  };

  const back = () => {
    setStep((s) => Math.max(s - 1, 1));
  };

  return (
    <Card className="relative w-full gap-0 rounded-none border-0 bg-transparent py-0 shadow-none ring-0">
      <CardContent className="h-fit w-full px-4 pt-4 pb-4.75 sm:pt-6">
        <Stepper step={step} />

        <p className="mb-1.75 h-3.75 w-fit text-xs font-bold text-[#FAF5FF]">
          STEP {Math.min(step, 3)} OF 3
        </p>

        <h1 className="mb-1.25 h-9 w-fit text-3xl font-bold text-[#F4EDFF]">
          {step === 1 && "Let’s start with you."}
          {step === 2 && "Keep it just yours."}
          {step === 3 && "Make yourself at home."}
          {step === 4 && "You’re all set!"}
        </h1>

        <p className="mb-5.75 h-3.75 w-81.5 text-xs text-[#FAF5FF]">
          {step === 1 && "A few details to make this space your own."}
          {step === 2 && "A strong password for everything that’s ahead."}
          {step === 3 && "The finishing touches. A little personality goes a long way."}
          {step === 4 && "Your profile has been created."}
        </p>

        <RegisterStep
          step={step}
          personalValues={personalValues}
          personalErrors={personalErrors}
          onPersonalChange={handlePersonalChange}
          securityValues={securityValues}
          securityErrors={securityErrors}
          onSecurityChange={handleSecurityChange}
          profileValues={profileValues}
          profileErrors={profileErrors}
          onProfileChange={handleProfileChange}
        />

        {step < 4 && (
          <div className="mt-7.5 mb-3.5 flex gap-3">
            {step > 1 && (
              <Button
                className="h-11 w-21.25 rounded-lg border border-[#90A1B9] bg-[#34253F]"
                variant="outline"
                onClick={back}
              >
                Back
              </Button>
            )}

            <Button
              className="h-11 w-full flex-1 rounded-lg bg-[#BE94FD]"
              onClick={next}
            >
              {step === 3 ? "Create my profile" : "Continue"}
            </Button>
          </div>
        )}

        <div className="flex h-fit w-full items-center justify-center gap-1.5">
          <LockKeyholeIcon className="h-2.75 w-2.75" />
          <p className="w-fit text-[10px] text-[#FAF5FF]">
            Progress is saved when you click Continue.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};