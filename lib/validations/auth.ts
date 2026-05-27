import { z } from "zod"

const MIN_PASSWORD_LENGTH = 8
const MAX_NAME_LENGTH = 150
const MAX_USERNAME_LENGTH = 100

const isValidName = (val: string) =>
  /^[a-zA-Z\s'-]+$/.test(val)

const isValidUserName = (val: string) =>
  /^[a-zA-Z0-9_.]+$/.test(val)

const passwordHasUppercase = (val: string) => /[A-Z]/.test(val)
const passwordHasLowercase = (val: string) => /[a-z]/.test(val)
const passwordHasNumber = (val: string) => /[0-9]/.test(val)
const passwordHasSpecial = (val: string) => /[!@#$%^&*()_+\-=\[\]{};':"\|,.<>\/?]/.test(val)

const passwordField = z
  .string()
  .min(MIN_PASSWORD_LENGTH, `Password must be at least ${MIN_PASSWORD_LENGTH} characters`)
  .refine(passwordHasUppercase, {
    message: "Password must contain at least one uppercase letter",
  })
  .refine(passwordHasLowercase, {
    message: "Password must contain at least one lowercase letter",
  })
  .refine(passwordHasNumber, {
    message: "Password must contain at least one number",
  })
  .refine(passwordHasSpecial, {
    message: "Password must contain at least one special character (!@#$%^&* etc.)",
  })

const emailField = z
  .string()
  .email("Invalid email address")
  .min(1, "Email is required")

const roleEnum = z.enum(["CANDIDATE", "EMPLOYER"])

export const registerSchema = z
  .object({
    name: z
      .string()
      .min(1, "Full name is required")
      .max(MAX_NAME_LENGTH, `Full name must be ${MAX_NAME_LENGTH} characters or less`)
      .refine(isValidName, {
        message: "Full name can only contain letters, spaces, apostrophes, and hyphens",
      }),

    userName: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(MAX_USERNAME_LENGTH, `Username must be ${MAX_USERNAME_LENGTH} characters or less`)
      .refine(isValidUserName, {
        message: "Username can only contain letters, numbers, dots, and underscores",
      }),

    email: emailField,

    password: passwordField,

    confirmPassword: z.string().min(1, "Please confirm your password"),

    role: roleEnum.default("CANDIDATE"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })

export type RegisterInput = z.infer<typeof registerSchema>

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Password is required"),
})

export type LoginInput = z.infer<typeof loginSchema>
