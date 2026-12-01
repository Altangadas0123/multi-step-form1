"use client";

import { ArrowLeft, ArrowRight, LockKeyholeIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { STEP_COPY } from "@/constants/steps";
import { Stepper } from "../stepper/Stepper";
import { RegisterStep } from "../steps/registerStep";
import { useRegisterForm } from "./useRegisterForm";

export const RegisterForm = () => {
  const form = useRegisterForm();
  const copy = STEP_COPY[form.step as keyof typeof STEP_COPY];

  return (
    <Card className="relative w-full gap-0 rounded-none border-0 bg-transparent py-0 shadow-none ring-0">
      <CardContent className="h-fit w-full px-4 pt-4 pb-4.75 sm:pt-6">
        <Stepper step={form.step} />

        {copy && (
          <>
            <p className="mb-1.75 h-3.75 w-fit text-xs font-bold text-[#FAF5FF]">
              STEP {form.step} OF 3
            </p>

            <h1 className="mb-1.25 h-9 w-fit text-3xl font-bold text-[#F4EDFF]">
              {copy.title}
            </h1>

            <p className="mb-5.75 h-3.75 w-81.5 text-xs text-[#FAF5FF]">
              {copy.subtitle}
            </p>
          </>
        )}

        <RegisterStep
          step={form.step}
          personalValues={form.personalValues}
          personalErrors={form.personalErrors}
          onPersonalChange={form.handlePersonalChange}
          onPersonalBlur={form.handlePersonalBlur}
          securityValues={form.securityValues}
          securityErrors={form.securityErrors}
          onSecurityChange={form.handleSecurityChange}
          onSecurityBlur={form.handleSecurityBlur}
          profileValues={form.profileValues}
          profileErrors={form.profileErrors}
          onProfileChange={form.handleProfileChange}
          onProfileBlur={form.handleProfileBlur}
          onRestart={form.handleRestart}
        />

        {copy && (
          <>
            <div className="mt-7.5 mb-3.5 flex gap-3">
              {form.step > 1 && (
                <Button
                  type="button"
                  className="h-11 w-24 rounded-lg border border-white/25 bg-white/5 text-[#FAF5FF] hover:bg-white/10"
                  variant="outline"
                  onClick={form.back}
                >
                  <ArrowLeft className="mr-1.5 h-4 w-4" />
                  Back
                </Button>
              )}

              <Button
                type="button"
                className="h-11 w-full flex-1 rounded-lg bg-[#BE94FD] font-medium text-[#1E1029] hover:bg-[#BE94FD]/90"
                onClick={form.next}
              >
                {copy.cta}
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>

            <div className="flex h-fit w-full items-center justify-center gap-1.5">
              <LockKeyholeIcon className="h-2.75 w-2.75 text-[#FAF5FF]/70" />
              <p className="w-fit text-[10px] text-[#FAF5FF]/70">
                Progress is saved when you click Continue.
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};
