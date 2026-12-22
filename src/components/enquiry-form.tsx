"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { contact } from "@/content/contact";
import { finn } from "@/content/finn";
import { site } from "@/content/site";
import { enquirySchema, fieldErrors, type EnquiryField, type EnquiryResponse, type FieldErrors } from "@/lib/enquiry";
import styles from "./enquiry-form.module.css";
import { Turnstile } from "./turnstile";
import { WaitingOnFinn } from "./waiting-on-finn";

/*
 * The form reads as a message to Finn. The large words are only a helper, so they're aria-hidden:
 * every field keeps its own <label>. Mock-up: docs/mockups/contact.html
 */

const big =
  "text-[length:clamp(24px,2.65vw,38px)] leading-[1.1] font-medium tracking-[-0.03em] whitespace-nowrap pt-[calc(27px+(60px-1.1em)/2)] max-md:h-9 max-md:pt-0 max-sm:text-2xl";

const fieldBase =
  "block w-full bg-soft px-4 font-[inherit] text-[21px] leading-[1.4] font-medium tracking-[-0.015em] text-ink outline-none transition-[background-color,box-shadow,border-color] duration-150 " +
  "rounded-t-xl rounded-b-[3px] border-0 border-b-2 border-b-[#7d8490] " +
  "focus:rounded-xl focus:border-b-ink focus:bg-white focus:shadow-[0_0_0_2px_#111317,0_0_0_6px_#ffb224] " +
  "max-lg:px-[13px] max-lg:text-[19px] max-md:text-xl";

// A filled gap gets a soft fill and an amber line. Only while it isn't focused, so the focus ring wins.
const fieldFilled =
  "placeholder-shown:hover:border-b-ink placeholder-shown:hover:bg-[#eceef2] " +
  "not-placeholder-shown:not-focus:border-b-ink not-placeholder-shown:not-focus:bg-[#fff8e8] not-placeholder-shown:not-focus:shadow-[inset_0_-4px_0_#ffb224]";

const fieldInvalid = "border-b-error bg-[#fdf1f0]";

type FieldProps = {
  name: EnquiryField;
  label: string;
  optional?: boolean;
  error?: string;
  type?: string;
  autoComplete?: string;
  /** Flex weight of the field on a line, from the mock-up. */
  grow?: string;
  /** The large words before the field. Hidden from screen readers. */
  lead?: string;
  leadClass?: string;
  children?: ReactNode;
  multiline?: boolean;
  value?: string;
  onValue?: (value: string) => void;
};

function Field({ name, label, optional, error, type = "text", autoComplete, grow = "", multiline, value, onValue, children }: FieldProps) {
  const shared = {
    id: name,
    name,
    placeholder: " ",
    autoComplete,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${name}-error` : undefined,
    className: `${fieldBase} ${error ? fieldInvalid : fieldFilled}`,
  };
  return (
    <div className={`min-w-0 flex-[1_1_0] ${multiline ? "" : "max-md:mt-[-36px] max-md:mb-6"} ${grow}`}>
      <label
        htmlFor={name}
        className={`mb-[7px] block text-[15px] leading-5 font-semibold max-md:m-0 max-md:flex max-md:h-9 max-md:justify-end max-md:gap-[.3em] max-md:pt-2 max-sm:text-sm ${multiline ? "max-md:mb-2 max-md:h-auto max-md:justify-start max-md:p-0 max-sm:text-[15px]" : ""}`}
      >
        {label}
        {optional && <span className="font-normal text-mute"> (optional)</span>}
      </label>
      {multiline ? (
        <textarea
          rows={3}
          maxLength={1000}
          value={value}
          onChange={(event) => onValue?.(event.target.value)}
          {...shared}
          className={`${shared.className} h-32 resize-y py-[15px]`}
        />
      ) : (
        <input type={type} {...shared} className={`${shared.className} h-[60px] pt-0.5`} />
      )}
      {error && (
        <p
          id={`${name}-error`}
          className="mt-[9px] flex gap-2 text-base leading-[1.35] font-medium text-error before:mt-px before:size-5 before:flex-none before:rounded-full before:bg-error before:text-center before:text-sm before:leading-5 before:font-bold before:text-white before:content-['!']"
        >
          {error}
        </p>
      )}
      {children}
    </div>
  );
}

function Line({ children }: { children: ReactNode }) {
  return <div className="mb-[26px] flex items-start gap-x-[18px] max-md:mb-0 max-md:grid max-md:grid-cols-[minmax(0,1fr)] max-md:gap-0">{children}</div>;
}

const pickClass =
  "inline-flex h-11 cursor-pointer items-center gap-[7px] rounded-[22px] border-[1.5px] border-[#7d8490] bg-white pr-[13px] pl-[11px] font-[inherit] text-[15px] leading-none font-medium text-ink transition-[background-color,border-color] duration-150 " +
  "before:size-3.5 before:bg-current before:content-[''] before:[clip-path:polygon(43%_0,57%_0,57%_43%,100%_43%,100%_57%,57%_57%,57%_100%,43%_100%,43%_57%,0_57%,0_43%,43%_43%)] " +
  "hover:border-ink hover:bg-soft aria-pressed:border-ink aria-pressed:bg-amber aria-pressed:before:[clip-path:polygon(0_52%,12%_40%,36%_64%,88%_12%,100%_24%,36%_88%)]";

/** Adds a quick pick to the message, or takes it out if it's already there. */
function togglePick(message: string, pick: string) {
  if (message.includes(pick)) return message.replace(pick, "").replace(/^, |, $/g, "").replace(", , ", ", ");
  return (message.trim() ? `${message.trim()}, ` : "") + pick;
}

type Values = Record<EnquiryField, string>;
type Problem = "" | "captcha" | "failed" | "waiting";

const linkClass = "link wrap-anywhere";

function Sent({ values }: { values: Values }) {
  let marks = 0;
  const mark = (text: string) => (
    <mark className={styles.mark} style={{ "--i": marks++ } as CSSProperties}>{text}</mark>
  );
  const { name, business, phone, email, message } = values;
  return (
    <div role="status">
      <div className="flex items-center gap-5 max-sm:gap-3.5">
        <span className={`${styles.tick} grid size-16 flex-none place-items-center rounded-full bg-amber max-sm:size-[52px]`} aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 32 32" className="max-sm:w-[26px]">
            <path d="M7 17l6 6L25 10" className={styles.tickPath} />
          </svg>
        </span>
        <div>
          <h2 className="text-[length:clamp(32px,3.6vw,52px)] leading-none">Message sent</h2>
          <p className="mt-1.5 text-lg text-mute max-sm:mt-1 max-sm:text-base">Thanks. This is what Finn got.</p>
        </div>
      </div>
      <blockquote className="my-[clamp(24px,2.8vw,38px)] text-[length:clamp(25px,3.1vw,44px)] leading-[1.42] font-medium tracking-[-0.035em] text-balance max-md:text-pretty">
        Hi Finn, I’m {mark(name)}
        {business && <> from {mark(business)}</>}. You can{" "}
        {phone && <>ring me on {mark(phone.replaceAll(" ", "\u00a0"))}</>}
        {phone && email && " or "}
        {email && <>email {mark(email)}</>}.
        {message && <> I’d like a hand with: {mark(message)}</>}
      </blockquote>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-[18px] border-t border-line pt-6">
        <WaitingOnFinn item={finn.replyTime} />
        <p>
          Something not right, or can’t wait? Call or WhatsApp{" "}
          <a href={site.phone.href} className="link-more">{site.phone.display}</a>
        </p>
      </div>
    </div>
  );
}

export function EnquiryForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [problem, setProblem] = useState<Problem>("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState<Values | null>(null);

  // The button that had focus has gone, so focus moves to the form's region for keyboard and screen reader users.
  useEffect(() => {
    if (status === "sent") document.getElementById("enquiry")?.focus();
  }, [status]);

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
      if (Object.keys(fields).length === 0) setProblem("waiting");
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
      const { name, business, phone, email, message } = parsed.data;
      setSent({ name, business, phone, email, message });
      setStatus("sent");
      return;
    }

    setStatus("idle");
    setCaptchaToken("");
    setAttempt((n) => n + 1); // each captcha token works once
    if (result.error === "invalid_input") showFieldErrors(result.fields);
    else if (result.error === "captcha_failed") setProblem("captcha");
    else setProblem("failed");
  }

  if (status === "sent" && sent) return <Sent values={sent} />;

  const { form: words } = contact;
  return (
    <form ref={form} onSubmit={handleSubmit} noValidate>
      <div className="mb-[clamp(26px,2.8vw,38px)] flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
        <h2 className="text-[length:clamp(23px,2vw,28px)] tracking-[-0.025em]">{words.title}</h2>
        <p className="text-base text-mute">{words.hint}</p>
      </div>

      <Line>
        <span className={big} aria-hidden="true">Hi Finn, I’m</span>
        <Field name="name" label="Your name" autoComplete="name" error={errors.name} />
        <span className={big} aria-hidden="true">from</span>
        <Field name="business" label="Business name" optional autoComplete="organization" error={errors.business} grow="grow-[1.3]" />
      </Line>

      <Line>
        <span className={`${big} min-w-[8.4em] max-md:min-w-0`} aria-hidden="true">You can ring me on</span>
        <Field name="phone" label="Phone" type="tel" autoComplete="tel" error={errors.phone} grow="max-lg:min-w-[150px]" />
        <span className={big} aria-hidden="true">or email</span>
        <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} grow="grow-[1.75]" />
      </Line>

      <Line>
        <span className={`${big} min-w-[8.4em] max-md:min-w-0`} aria-hidden="true">I’d like a hand with</span>
        <Field name="message" label="What can we help with?" optional multiline error={errors.message} value={message} onValue={setMessage}>
          <div role="group" aria-label={words.picksLabel} className="mt-3.5 flex flex-wrap items-center gap-x-1.5 gap-y-2">
            <span aria-hidden="true" className="basis-full text-[15px] text-mute">{words.picksIntro}</span>
            {words.picks.map((pick) => (
              <button key={pick} type="button" aria-pressed={message.includes(pick)} onClick={() => setMessage(togglePick(message, pick))} className={pickClass}>
                {pick}
              </button>
            ))}
          </div>
        </Field>
      </Line>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website2">Leave this empty</label>
        <input id="website2" name="website2" tabIndex={-1} autoComplete="off" />
      </div>
      <Turnstile key={attempt} onToken={setCaptchaToken} />

      <p role="alert" className="mt-[26px] rounded-xl bg-[#fdf1f0] px-[18px] py-3.5 text-[17px] font-medium text-error empty:hidden">
        {problem === "waiting" && "Wait for the spam check to finish, then send again."}
        {problem === "captcha" && "The spam check didn’t pass. Try sending again."}
        {problem === "failed" && (
          <>
            Your message didn’t send. Ring us on{" "}
            <a href={site.phone.href} className="font-semibold underline underline-offset-4 wrap-anywhere">{site.phone.display}</a> or email{" "}
            <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-4 wrap-anywhere">{site.email}</a>.
          </>
        )}
      </p>

      <div className="mt-[30px] flex flex-wrap items-center gap-x-6 gap-y-[18px] max-sm:[&>*]:w-full">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-[60px] cursor-pointer items-center justify-center rounded-xl bg-amber px-9 text-lg font-semibold text-ink transition-[background-color,transform] duration-150 hover:bg-[#ffc04d] active:translate-y-px disabled:translate-y-0 disabled:cursor-default disabled:bg-line"
        >
          {status === "sending" && (
            <span aria-hidden="true" className="mr-[11px] size-[18px] rounded-full border-[2.5px] border-[#7d8490] border-t-ink motion-safe:animate-[spin_.8s_linear_infinite]" />
          )}
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <div className="**:data-waiting-on-finn:px-4 **:data-waiting-on-finn:py-[7px] **:data-waiting-on-finn:text-[15px] **:data-waiting-on-finn:leading-[1.35]">
          <WaitingOnFinn item={finn.replyTime} />
        </div>
      </div>

      <div className="mt-[30px] flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line pt-[22px] text-base text-mute">
        <p>How we use your details: <Link href="/privacy" className={linkClass}>privacy</Link></p>
        <p>Rather use your own email? <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a></p>
      </div>
    </form>
  );
}
