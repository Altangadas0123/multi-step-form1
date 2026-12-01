import { registrationSchema } from "./schema/register.schema";
import { z } from "zod";
import { UseFormReturn } from "react-hook-form"

declare global {
  type FromStep = 0 | 1 | 2;

  type RegisterValues = z.infer<typeof registrationSchema>;

  type StepComponentProps = {from:UseFormReturn<RegisterValues> }
}