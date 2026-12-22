import { z } from "zod";

const text = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters.`);

export const enquirySchema = z
  .object({
    name: text(100).min(1, "Enter your name."),
    business: text(150).default(""),
    phone: text(40).default(""),
    email: z.union([z.literal(""), z.email("Check your email address.")]).default(""),
    message: text(1000).default(""),
    captchaToken: z.string().min(1),
  })
  .refine((data) => data.phone !== "" || data.email !== "", {
    path: ["phone"],
    message: "Enter a phone number or an email address so we can get back to you.",
  });

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = "name" | "business" | "phone" | "email" | "message";
export type FieldErrors = Partial<Record<EnquiryField, string>>;

export type EnquiryResponse =
  | { ok: true }
  | { ok: false; error: "invalid_input"; fields: FieldErrors }
  | { ok: false; error: "captcha_failed" | "server_error" };

/** First message for each visible field. */
export function fieldErrors(error: z.ZodError): FieldErrors {
  const fields: FieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as EnquiryField | "captchaToken";
    if (field !== "captchaToken" && !fields[field]) fields[field] = issue.message;
  }
  return fields;
}
