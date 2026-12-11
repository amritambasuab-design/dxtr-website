import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { routes } from "./routes";

/**
 * Automated WCAG 2.2 AA checks with axe-core. These catch a large share of
 * issues (contrast, names, landmarks, ARIA) but not all: a manual audit with a
 * screen reader is still needed before launch.
 */
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const path of routes) {
  test(`${path} has no WCAG 2.2 AA violations`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const results = await new AxeBuilder({ page }).withTags(tags).analyze();
    const summary = results.violations.map(
      (v) =>
        `${v.id} (${v.impact}): ${v.nodes
          .map((n) => n.target.join(" "))
          .slice(0, 3)
          .join(", ")}`,
    );
    expect(summary).toEqual([]);
  });
}

test("cookie settings dialog has no violations", async ({ page }) => {
  await page.goto("/cookies");
  await page.getByRole("button", { name: "Open cookie settings" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  const results = await new AxeBuilder({ page }).withTags(tags).include("dialog").analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});

test("contact form errors have no violations", async ({ page, isMobile }) => {
  test.skip(isMobile, "One run is enough; the form rate limit is per client");
  await page.goto("/contact");
  await page.locator("main form").getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  const results = await new AxeBuilder({ page }).withTags(tags).include("main form").analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});
