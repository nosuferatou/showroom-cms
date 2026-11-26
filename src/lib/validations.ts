import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter"),
  phone: z
    .string()
    .trim()
    .min(8, "Nomor telepon minimal 8 digit")
    .max(18, "Nomor telepon maksimal 18 digit")
    .regex(/^[0-9+\s\-()]+$/, "Format nomor telepon tidak valid"),
  message: z.string().trim().min(5, "Pesan pertanyaan minimal 5 karakter"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
