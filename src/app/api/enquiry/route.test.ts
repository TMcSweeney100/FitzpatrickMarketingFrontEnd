import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.hoisted(() => vi.fn());
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

import { POST } from "./route";

const valid = {
  name: "Mary Ryan",
  business: "Ryan’s Hardware",
  phone: "087 000 0000",
  email: "mary@example.com",
  message: "We need a website.",
  captchaToken: "token",
  website2: "",
};

const post = (body: unknown) =>
  POST(new Request("http://localhost/api/enquiry", { method: "POST", body: JSON.stringify(body) }));

const captcha = (success: boolean) =>
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ success })));

beforeEach(() => {
  for (const name of ["RESEND_API_KEY", "COMPANY_EMAIL", "FROM_INTERNAL", "FROM_PUBLIC_ACK", "TURNSTILE_SECRET"]) {
    vi.stubEnv(name, "test");
  }
  vi.spyOn(console, "error").mockImplementation(() => {});
  send.mockReset().mockResolvedValue({ data: { id: "1" }, error: null });
  captcha(true);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("POST /api/enquiry", () => {
  it("accepts exactly what the form sends and emails both sides", async () => {
    const response = await post(valid);
    expect(response.status).toBe(200);
    expect(send).toHaveBeenCalledTimes(2);
    expect(send.mock.calls[0][0]).toMatchObject({ replyTo: "mary@example.com" });
  });

  it("accepts a phone number with no email, and sends no copy", async () => {
    expect((await post({ ...valid, email: "" })).status).toBe(200);
    expect(send).toHaveBeenCalledTimes(1);
  });

  it("asks for a phone number or email when both are missing", async () => {
    const response = await post({ ...valid, phone: "", email: "" });
    expect(response.status).toBe(400);
    expect((await response.json()).fields.phone).toMatch(/phone number or an email/);
  });

  it("names the field when the email address is wrong", async () => {
    const response = await post({ ...valid, email: "mary@" });
    expect((await response.json()).fields).toEqual({ email: "Check your email address." });
  });

  it("drops bot submissions without sending anything", async () => {
    expect((await post({ ...valid, website2: "spam" })).status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });

  it("rejects a failed captcha", async () => {
    captcha(false);
    const response = await post(valid);
    expect(response.status).toBe(400);
    expect((await response.json()).error).toBe("captcha_failed");
  });

  it("reports an error when Resend could not send the enquiry", async () => {
    send.mockResolvedValueOnce({ data: null, error: { message: "domain not verified" } });
    expect((await post(valid)).status).toBe(500);
  });

  it("still succeeds when only the visitor’s copy fails", async () => {
    send.mockResolvedValueOnce({ data: { id: "1" }, error: null });
    send.mockResolvedValueOnce({ data: null, error: { message: "bounced" } });
    expect((await post(valid)).status).toBe(200);
  });

  it("rejects a body that is not JSON", async () => {
    const request = new Request("http://localhost/api/enquiry", { method: "POST", body: "nope" });
    expect((await POST(request)).status).toBe(400);
  });
});
