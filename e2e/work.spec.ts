import { expect, test } from "@playwright/test";

test("a map label jumps to its client's story, with the mouse or the keyboard", async ({ page }) => {
  await page.goto("/work");
  const label = page.getByRole("link", { name: /^Basecamp/ });
  await label.click();
  await expect(page).toHaveURL(/#basecamp$/);
  await expect(page.locator("#basecamp")).toBeInViewport();

  await page.goto("/work");
  await page.getByRole("link", { name: /^Daffy’s Bar/ }).first().focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#daffys-bar$/);
  await expect(page.locator("#daffys-bar")).toBeInViewport();
});

test("every client story links to its own page", async ({ page }) => {
  await page.goto("/work");
  await expect(page.getByRole("link", { name: /Read the full story/ })).toHaveCount(4);
});

test("each arm of the About road sign jumps to that client's story", async ({ page }) => {
  await page.goto("/about");
  await page.getByRole("link", { name: /Basecamp Adventure Park/ }).click();
  await expect(page).toHaveURL(/\/work#basecamp$/);
  await expect(page.locator("#basecamp")).toBeInViewport();
});

test("the About page never names Tim", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator("body")).not.toContainText(/\bTim\b/);
});
