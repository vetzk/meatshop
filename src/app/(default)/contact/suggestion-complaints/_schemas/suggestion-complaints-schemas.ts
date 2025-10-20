import * as z from "zod";

export const SuggestionComplaintsSchema = z.object({
    name: z.string().min(1, { message: "Name is required" }),
    surname: z.string().min(1, { message: "Surname is required" }),
    email: z.string().email({ message: "Invalid email address" }),
    phone: z
        .string()
        .min(10, { message: "Telephone must be at least 10 characters" })
        .max(15, { message: "Telephone must be at most 15 characters" }),
    subject: z.string().min(1, { message: "Subject is required" }),
    message: z.string().min(1, { message: "Message is required" }),
});
