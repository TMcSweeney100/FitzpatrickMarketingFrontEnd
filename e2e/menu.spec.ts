import { expect, test } from "@playwright/test";

test("phone menu opens, closes with Escape and navigates", async ({ page }, info) => {
  test.skip(info.project.name !== "phone", "The menu button only shows on small screens");
  await page.goto("/");
  const button = page.getByRole("button", { name: "Menu" });
  await button.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await button.click();
  await page.getByRole("dialog").getByRole("link", { name: "Contact us" }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("the email button on another page opens the form", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Email us" }).click();
  await expect(page).toHaveURL(/\/contact#enquiry$/);
  await expect(page.getByRole("region", { name: "Enquiry form" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Your name")).toBeFocused();
});

test("the bar hides on the way down, and comes back on the way up or with the keyboard", async ({ page }) => {
  await page.goto("/get-online");
  const bar = page.getByRole("banner");
  await expect(bar).toBeInViewport();
  await page.mouse.wheel(0, 1200);
  await expect(bar).not.toBeInViewport();
  await page.mouse.wheel(0, -200);
  await expect(bar).toBeInViewport();
  await page.mouse.wheel(0, 600);
  await expect(bar).not.toBeInViewport();
  await bar.getByRole("link").first().focus();
  await page.keyboard.press("Tab");
  await expect(bar).toBeInViewport();
});

test("with reduced motion on, the amber line is already drawn", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/", "/get-online", "/work"]) {
    await page.goto(path);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  }
});
