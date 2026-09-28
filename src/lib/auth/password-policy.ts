import { z } from "zod";

export const passwordSchema = z
  .string()
  .min(8)
  .max(72)
  .regex(/[a-z]/)
  .regex(/[A-Z]/)
  .regex(/[0-9]/);

export const PASSWORD_POLICY_COPY =
  "Passwords need at least 8 characters, including uppercase, lowercase, and a number.";
