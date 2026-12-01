import { Camera, Lock, User } from "lucide-react";
import type { PersonalInfo, ProfileInfo, SecurityInfo } from "@/schema/register.schema";

export const STEPS = [
  { label: "Personal info", icon: User },
  { label: "Security", icon: Lock },
  { label: "Profile", icon: Camera },
] as const;

export const STEP_COPY = {
  1: {
    title: "Let’s start with you.",
    subtitle: "A few details to make this space your own.",
    cta: "Continue",
  },
  2: {
    title: "Keep it just yours.",
    subtitle: "A strong password for everything that’s ahead.",
    cta: "Continue",
  },
  3: {
    title: "Make yourself at home.",
    subtitle: "The finishing touches. A little personality goes a long way.",
    cta: "Create my profile",
  },
} as const;

export const INITIAL_PERSONAL: PersonalInfo = {
  firstName: "",
  lastName: "",
  email: "",
};

export const INITIAL_SECURITY: SecurityInfo = {
  password: "",
  confirmPassword: "",
};

export const INITIAL_PROFILE: ProfileInfo = {
  phoneNumber: "",
  dateOfBirth: "",
  profileImage: undefined,
};
