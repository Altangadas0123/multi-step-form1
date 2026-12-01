import { z } from "zod";

const name = z
  .string()
  .trim()
  .min(2, "Enter at least 2 letters.")
  .regex(/^\p{L}+$/u, "Use letters only.");

export const getMaxBirthdayDate = (baseDate = new Date()) =>
  new Date(baseDate.getFullYear() - 13, baseDate.getMonth(), 1);

export const formatIsoDate = (date: Date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const isAllowedBirthday = (dateString: string) => {
  const parts = dateString.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return false;

  const selected = new Date(parts[0], parts[1] - 1, parts[2]);
  return !Number.isNaN(selected.getTime()) && selected <= getMaxBirthdayDate();
};

const fieldValues = z.object({
  firstName: name,
  lastName: name,
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("Enter a valid email address.")),
  password: z
    .string()
    .min(8, "Use at least 8 characters.")
    .regex(/[A-Z]/, "Add an uppercase letter.")
    .regex(/[a-z]/, "Add a lowercase letter.")
    .regex(/[0-9]/, "Add a number.")
    .regex(/[^A-Za-z0-9\s]/, "Add a special character."),
  confirmPassword: z.string().min(1, "Enter your password again."),
  phoneNumber: z.string().regex(/^\d{8}$/, "Enter exactly 8 digits."),
  profileImage: z
    .instanceof(File)
    .refine((file) => file.size <= 1024 * 1024 * 5, "File must be 5MB or smaller.")
    .optional(),
  dateOfBirth: z
    .string()
    .min(1, "Choose your birthday.")
    .refine(isAllowedBirthday, "You must be 13 or older to join."),
});

export const personalInfoSchema = fieldValues.pick({
  firstName: true,
  lastName: true,
  email: true,
});

export const securitySchema = fieldValues
  .pick({
    password: true,
    confirmPassword: true,
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const profileSchema = fieldValues.pick({
  phoneNumber: true,
  dateOfBirth: true,
  profileImage: true,
});

export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type SecurityInfo = z.infer<typeof securitySchema>;
export type ProfileInfo = z.infer<typeof profileSchema>;
