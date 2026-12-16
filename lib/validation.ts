import { z } from "zod";
import { contactOptions } from "@/lib/content";

const pick = (list: string[], message: string) =>
  z.string().refine((v) => list.includes(v), { message });

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "That name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(150, "That email is too long."),
  organisation: z
    .string()
    .trim()
    .min(2, "Please enter your organisation’s name.")
    .max(150, "That name is too long."),
  orgType: pick(contactOptions.orgTypes, "Please select an organisation type."),
  sector: pick(contactOptions.sectors, "Please select a sector."),
  enquiry: pick(contactOptions.enquiries, "Please select the nature of your enquiry."),
  description: z
    .string()
    .trim()
    .min(20, "Please add a little more detail (at least 20 characters).")
    .max(2000, "Please keep this under 2,000 characters."),
  funding: pick(contactOptions.funding, "Please select the funding range."),
  method: pick(contactOptions.methods, "Please select a contact method."),
  consent: z.boolean().refine((v) => v === true, {
    message: "Please confirm that you have read the privacy notice.",
  }),
  website: z.string().optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;