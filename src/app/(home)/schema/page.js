import { z } from "zod"

export const HomeSchema = z.object({
    nama: z.string().min(6, "Minimal 6 karakter"),
    email: z.string().email("Format Email Salah") 
})