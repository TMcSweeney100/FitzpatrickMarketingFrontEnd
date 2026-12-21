import { expect, test } from "@playwright/test";

test("the email button goes to the form", async ({ page }) => {
  await page.goto("/contact");
  const emailUs = page.getByRole("link", { name: "Email us" });
  const form = page.getByRole("region", { name: "Enquiry form" });
  const top = () => form.evaluate((el) => Math.round(el.getBoundingClientRect().top));
  await emailUs.click();
  await expect.poll(top).toBe(24);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await emailUs.click(); // a second click has to work too
  await expect.poll(top).toBe(24);
});

test("explains what is missing and focuses the field", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await expect(page.getByLabel("Your name")).toBeFocused();
});

test("sends with just a name and phone number", async ({ page }) => {
  let sent: Record<string, unknown> = {};
  await page.route("**/api/enquiry", async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto("/contact");
  await page.getByLabel("Your name").fill("Mary Ryan");
  await page.getByLabel("Phone").fill("087 000 0000");
  await expect(async () => {
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("heading", { name: "Message sent" })).toBeVisible({ timeout: 1000 });
  }).toPass();
  expect(sent).toMatchObject({ name: "Mary Ryan", phone: "087 000 0000" });
  expect(sent.captchaToken).not.toBe("");
});

test("shows a way to reach us when sending fails", async ({ page }) => {
  await page.route("**/api/enquiry", (route) => route.fulfill({ status: 500, json: { ok: false, error: "server_error" } }));
  await page.goto("/contact");
  await page.getByLabel("Your name").fill("Mary Ryan");
  await page.getByLabel("Phone").fill("087 000 0000");
  await expect(async () => {
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText(/Your message didn’t send/)).toBeVisible({ timeout: 1000 });
  }).toPass();
});
