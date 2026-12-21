import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  "/", "/get-online", "/marketing", "/work", "/work/west-lake", "/work/basecamp",
  "/work/daffys-bar", "/work/essential-bathrooms", "/about", "/contact", "/privacy",
];

for (const path of pages) {
  test(`${path} loads, fits the screen and is accessible`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);

    const { violations } = await new AxeBuilder({ page }).exclude("iframe").analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
  });
}
