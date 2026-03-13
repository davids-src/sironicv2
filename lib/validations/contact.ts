import {z} from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Legalabb 2 karakter"),
  email: z.string().trim().email("Ervenyes email cimet adj meg"),
  company: z.string().trim().min(2, "Add meg a ceg nevet"),
  message: z.string().trim().min(20, "Legalabb 20 karakter"),
  honeypot: z.string().optional().default("")
});

export type ContactInput = z.infer<typeof contactSchema>;
