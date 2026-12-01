import { z } from "zod";

const name = z
  .string()
  .trim()
  .min(2, "Enter at least 2 letters.")
  .regex(/^\p{L}+$/u, "Use letters only.");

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
  dateOfBirth: z.string().min(1, "Choose your birthday."),
});

const verifyPassword = (values: { password: string; confirmPassword: string }) =>
  values.password === values.confirmPassword;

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
  .refine(verifyPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const profileSchema = fieldValues.pick({
  phoneNumber: true,
  dateOfBirth: true,
  profileImage: true,
});

export const registrationSchema = fieldValues.refine(verifyPassword, {
  path: ["confirmPassword"],
  message: "Passwords do not match.",
});

export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type SecurityInfo = z.infer<typeof securitySchema>;
export type ProfileInfo = z.infer<typeof profileSchema>;
export type RegisterValues = z.infer<typeof registrationSchema>;