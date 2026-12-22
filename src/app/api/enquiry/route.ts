import { Resend } from "resend";
import { site } from "@/content/site";
import { enquirySchema, fieldErrors, type Enquiry, type EnquiryResponse } from "@/lib/enquiry";

const reply = (body: EnquiryResponse, status = 200) => Response.json(body, { status });

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

async function captchaPassed(token: string): Promise<boolean> {
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret: requiredEnv("TURNSTILE_SECRET"), response: token }),
  });
  const result: { success: boolean } = await response.json();
  return result.success;
}

async function sendEmails(enquiry: Enquiry): Promise<void> {
  const resend = new Resend(requiredEnv("RESEND_API_KEY"));

  // Resend reports failures in `error`; it does not throw.
  const { error } = await resend.emails.send({
    from: requiredEnv("FROM_INTERNAL"),
    to: requiredEnv("COMPANY_EMAIL"),
    replyTo: enquiry.email || undefined,
    subject: `New enquiry from ${enquiry.business || enquiry.name}`,
    text: [
      `Name: ${enquiry.name}`,
      `Business: ${enquiry.business || "Not given"}`,
      `Phone: ${enquiry.phone || "Not given"}`,
      `Email: ${enquiry.email || "Not given"}`,
      "",
      enquiry.message || "No message.",
    ].join("\n"),
  });
  if (error) throw new Error(`Enquiry email failed: ${error.message}`);

  if (!enquiry.email) return;

  // The enquiry has already arrived, so a failed copy must not show the visitor an error.
  const copy = await resend.emails.send({
    from: requiredEnv("FROM_PUBLIC_ACK"),
    to: enquiry.email,
    subject: "We got your message",
    text: `Hi ${enquiry.name},\n\nThanks for getting in touch. We'll get back to you within one working day.\n\nIf it's urgent, ring us on ${site.phone.display}.\n\n${site.name}`,
  });
  if (copy.error) console.error("Acknowledgement email failed", copy.error.message);
}

export async function POST(request: Request): Promise<Response> {
  const body: unknown = await request.json().catch(() => null);

  // Honeypot: people never see this field, so a value means a bot. Pretend it worked.
  if (typeof body === "object" && body !== null && "website2" in body && body.website2) {
    return reply({ ok: true });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return reply({ ok: false, error: "invalid_input", fields: fieldErrors(parsed.error) }, 400);
  }

  try {
    if (!(await captchaPassed(parsed.data.captchaToken))) {
      return reply({ ok: false, error: "captcha_failed" }, 400);
    }
    await sendEmails(parsed.data);
    return reply({ ok: true });
  } catch (error) {
    console.error("Enquiry failed", error);
    return reply({ ok: false, error: "server_error" }, 500);
  }
}
