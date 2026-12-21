"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { enquirySchema, fieldErrors, type EnquiryField, type EnquiryResponse, type FieldErrors } from "@/lib/enquiry";
import { buttonClass } from "./button-link";
import { Turnstile } from "./turnstile";

type FieldProps = {
  name: EnquiryField;
  label: string;
  error?: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
};

function Field({ name, label, error, type = "text", autoComplete, multiline }: FieldProps) {
  const shared = {
    id: name,
    name,
    autoComplete,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${name}-error` : undefined,
    className: "mt-2 block w-full rounded-xl border-2 border-ink bg-white px-4 py-3 text-lg aria-invalid:border-error",
  };
  return (
    <div>
      <label htmlFor={name} className="font-semibold">{label}</label>
      {multiline ? <textarea rows={5} maxLength={1000} {...shared} /> : <input type={type} {...shared} />}
      {error && <p id={`${name}-error`} className="mt-2 text-error">{error}</p>}
    </div>
  );
}

export function EnquiryForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [problem, setProblem] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [attempt, setAttempt] = useState(0);

  function showFieldErrors(fields: FieldErrors) {
    setErrors(fields);
    const first = Object.keys(fields)[0];
    if (first) form.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const payload = { ...values, captchaToken };
    setProblem("");
    setErrors({});

    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const fields = fieldErrors(parsed.error);
      showFieldErrors(fields);
      if (Object.keys(fields).length === 0) setProblem("Wait for the spam check to finish, then send again.");
      return;
    }

    setStatus("sending");
    const result: EnquiryResponse = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((response) => response.json())
      .catch(() => ({ ok: false, error: "server_error" }));

    if (result.ok) {
      setStatus("sent");
      return;
    }

    setStatus("idle");
    setCaptchaToken("");
    setAttempt((n) => n + 1); // each captcha token works once
    if (result.error === "invalid_input") showFieldErrors(result.fields);
    else if (result.error === "captcha_failed") setProblem("The spam check didn’t pass. Try sending again.");
    else setProblem(`Your message didn’t send. Ring us on ${site.phone.display} or email ${site.email}.`);
  }

  if (status === "sent") {
    return (
      <div role="status">
        <h2>Message sent</h2>
        <p className="mt-3 text-lead">We’ll get back to you within one working day.</p>
      </div>
    );
  }

  return (
    <form ref={form} onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <h2>Email us</h2>
      <Field name="name" label="Your name" autoComplete="name" error={errors.name} />
      <Field name="business" label="Business name (optional)" autoComplete="organization" error={errors.business} />
      <Field name="phone" label="Phone" type="tel" autoComplete="tel" error={errors.phone} />
      <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} />
      <Field name="message" label="What can we help with? (optional)" multiline error={errors.message} />
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website2">Leave this empty</label>
        <input id="website2" name="website2" tabIndex={-1} autoComplete="off" />
      </div>
      <Turnstile key={attempt} onToken={setCaptchaToken} />
      <p role="alert" className="text-error empty:hidden">{problem}</p>
      <button type="submit" disabled={status === "sending"} className={`${buttonClass()} w-full sm:w-fit`}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
