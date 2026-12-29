import { z } from "zod";
/** Shared by the form and the API. Unknown keys such as "role" are dropped. */
export const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a 10-digit mobile number"),
  serviceIds: z.array(z.number().int().min(1).max(3)).min(1, "Choose at least one service").max(3).transform((v) => [...new Set(v)]),
  businessName: z.string().trim().max(100).optional(),
  city: z.string().trim().max(60).optional(),
  password: z.string().min(8, "Use at least 8 characters").max(72, "Use 72 characters or fewer"),
  confirmPassword: z.string(),
}).refine((v) => v.password === v.confirmPassword, { message: "Passwords do not match", path: ["confirmPassword"] });
