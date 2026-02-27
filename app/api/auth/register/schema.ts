import { z } from "zod";

export const RegisterSchema = z.object({
    email: z.email("Invalid email address").min(1, "Email is required"),

    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(64, "Password must be less than 64 characters"),
});
