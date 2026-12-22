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
