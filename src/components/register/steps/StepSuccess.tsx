"use client";

import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

type StepSuccessProps = {
  onRestart: () => void;
};

export const StepSuccess = ({ onRestart }: StepSuccessProps) => {
  return (
    <div className="flex flex-col items-center py-6 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#BE94FD]">
        <Check className="h-8 w-8 text-[#BE94FD]" strokeWidth={3} />
      </div>

      <h2 className="mb-2 text-3xl font-bold text-[#F4EDFF]">
        You’re all set!
      </h2>

      <p className="mb-8 text-sm text-[#FAF5FF]/80">
        Your profile has been created.
      </p>

      <Button
        type="button"
        onClick={onRestart}
        className="h-12 w-full rounded-xl bg-[#BE94FD] text-base font-medium text-[#1E1029] hover:bg-[#BE94FD]/90"
      >
        Start over
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
};