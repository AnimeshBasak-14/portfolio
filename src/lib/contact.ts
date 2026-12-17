import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100, "Keep your name under 100 characters"),
  email: z.string().trim().email("Enter an email address I can reply to").max(150, "That email address is too long"),
  message: z
    .string()
    .trim()
    .min(10, "Write at least a sentence so I know how to help")
    .max(3000, "Keep the message under 3,000 characters"),
});

export type ContactField = keyof z.infer<typeof contactSchema>;
