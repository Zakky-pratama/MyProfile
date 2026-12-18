import { z } from "zod";

export const contactSubjects = [
  "project_collaboration",
  "job_opportunity",
  "general_inquiry",
] as const;

export type ContactSubject = (typeof contactSubjects)[number];

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "name_too_short")
    .max(100, "name_too_long"),
  email: z
    .string()
    .trim()
    .email("invalid_email")
    .max(254, "email_too_long"),
  subject: z.enum(contactSubjects, {
    message: "invalid_subject",
  }),
  message: z
    .string()
    .trim()
    .min(10, "message_too_short")
    .max(2000, "message_too_long"),
  // Hidden honeypot field: legitimate submissions leave this empty.
  website: z.string().max(0, "bot_detected").optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const guestbookMessageSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "guestbook_empty")
    .max(500, "guestbook_too_long"),
});

export type GuestbookMessageInput = z.infer<typeof guestbookMessageSchema>;
