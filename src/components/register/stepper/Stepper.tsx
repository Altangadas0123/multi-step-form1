import { Fragment } from "react";
import { STEPS } from "@/constants/steps";
import { StepIndicator } from "./StepIndicator";
import { StepLine } from "./StepLine";

export const Stepper = ({ step }: { step: number }) => {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex items-center">
        {STEPS.map((s, i) => {
          const n = i + 1;
          return (
            <Fragment key={s.label}>
              <StepIndicator number={n} active={step === n} done={step > n} />
              {n < STEPS.length && <StepLine filled={step > n} />}
            </Fragment>
          );
        })}
      </div>

      <div className="flex justify-between text-xs text-[#FAF5FF]">
        {STEPS.map((s) => (
          <span key={s.label} className="flex items-center gap-2">
            <s.icon className="size-3" />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
};
