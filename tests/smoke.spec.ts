import { expect, test, type Page } from "@playwright/test";
import { routes } from "./routes";

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    // Dev-only noise: hot reload socket and React dev warnings are not site errors.
    if (
      m.type() === "error" &&
      !/_next\/hmr|webpack-hmr|Download the React DevTools/.test(m.text())
    ) {
      errors.push(m.text());
    }
  });
  return errors;
}

test.describe("every page", () => {
  for (const path of routes) {
    test(`${path} renders with one h1, a title and no errors`, async ({ page, baseURL }) => {
      await page
        .context()
        .addCookies([
          { name: "dxtr_consent", value: "2026-12-draft-1|0|1800000000", url: baseURL! },
        ]);
      const errors = trackErrors(page);
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/DXTR Solutions/);
      await expect(page.locator("main#main")).toHaveCount(1);
      // No horizontal scrolling at any tested width.
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
});

test("unknown routes return the 404 page, not indexed", async ({ page }) => {
  const res = await page.goto("/this-page-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
});

test.describe("cookie consent", () => {
  test("banner offers equal choices and rejecting stores the choice without loading analytics", async ({
    page,
  }) => {
    await page.goto("/");
    const banner = page.getByRole("region", { name: /cookies on this website/i });
    await expect(banner).toBeVisible();
    const accept = banner.getByRole("button", { name: "Accept analytics" });
    const reject = banner.getByRole("button", { name: "Reject analytics" });
    const choose = banner.getByRole("button", { name: "Choose cookies" });
    for (const b of [accept, reject, choose]) await expect(b).toBeVisible();
    // Equal prominence: the accept and reject buttons are the same size.
    const [a, r] = await Promise.all([accept.boundingBox(), reject.boundingBox()]);
    expect(Math.abs((a?.height ?? 0) - (r?.height ?? 0))).toBeLessThan(2);

    await reject.click();
    await expect(banner).toBeHidden();
    const consent = (await page.context().cookies()).find((c) => c.name === "dxtr_consent");
    expect(decodeURIComponent(consent?.value ?? "")).toMatch(/\|0\|/);
    await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0);
  });
});

test.describe("navigation", () => {
  test("services mega-menu opens and closes with the keyboard", async ({
    page,
    isMobile,
    baseURL,
  }) => {
    test.skip(isMobile, "Desktop navigation only");
    await page
      .context()
      .addCookies([{ name: "dxtr_consent", value: "2026-12-draft-1|0|1800000000", url: baseURL! }]);
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Services" });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("link", { name: /Market entry/i }).first()).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toBeFocused();
  });

  test("mobile menu opens and links to every section", async ({ page, isMobile, baseURL }) => {
    test.skip(!isMobile, "Mobile navigation only");
    await page
      .context()
      .addCookies([{ name: "dxtr_consent", value: "2026-12-draft-1|0|1800000000", url: baseURL! }]);
    await page.goto("/");
    await page.getByRole("button", { name: /open menu/i }).click();
    const drawer = page.getByRole("dialog");
    await expect(drawer).toBeVisible();
    for (const name of ["Insights", "About", "Careers"]) {
      await expect(drawer.getByRole("link", { name, exact: true })).toBeVisible();
    }
  });
});

test.describe("forms", () => {
  test("contact form shows errors, then accepts a valid enquiry", async ({
    page,
    baseURL,
    isMobile,
  }) => {
    test.skip(isMobile, "One run is enough; the rate limit is per client");
    await page
      .context()
      .addCookies([{ name: "dxtr_consent", value: "2026-12-draft-1|0|1800000000", url: baseURL! }]);
    await page.goto("/contact");
    const form = page.locator("main form");
    await form.getByRole("button", { name: "Send message" }).click();
    await expect(form.getByText("Enter your full name.")).toBeVisible();
    await expect(form.getByText("Select at least one service.")).toBeVisible();

    await form.getByLabel("Full name", { exact: true }).fill("Test Person");
    await form.getByLabel("Work email", { exact: true }).fill("test@example.com");
    await form.getByLabel("Company", { exact: true }).fill("Example Test Ltd");
    await form.getByLabel("Country", { exact: true }).selectOption("United Kingdom");
    await form.getByText("Talent, hiring and Employer of Record").click();
    await form.getByLabel("Timeline", { exact: true }).selectOption("3-6");
    await form.getByRole("checkbox", { name: /I agree to DXTR Solutions processing/ }).check();
    // Submissions faster than the minimum fill time are treated as bots.
    await page.waitForTimeout(2600);
    await form.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText("Thank you. Your enquiry has been sent.")).toBeVisible();
  });

  test("consultation form pre-selects services from the link", async ({ page }) => {
    await page.goto("/book-a-consultation?services=market-entry,talent-and-hiring");
    await expect(
      page.getByRole("checkbox", { name: "Market entry and incorporation" }),
    ).toBeChecked();
    await expect(
      page.getByRole("checkbox", { name: "Talent, hiring and Employer of Record" }),
    ).toBeChecked();
    await expect(page.getByRole("checkbox", { name: "Strategy consulting" })).not.toBeChecked();
  });

  test("careers filters narrow the list", async ({ page }) => {
    await page.goto("/careers?function=Compliance");
    await expect(page.getByText(/^1 open role$/)).toBeVisible();
  });
});

test.describe("content and SEO", () => {
  test("service pages carry FAQ and breadcrumb structured data", async ({ page }) => {
    await page.goto("/services/market-entry");
    const types = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((els) => els.map((e) => JSON.parse(e.textContent ?? "{}")["@type"]));
    expect(types).toEqual(expect.arrayContaining(["FAQPage", "BreadcrumbList", "Service"]));
  });

  test("the legal service page shows the regulatory notice", async ({ page }) => {
    await page.goto("/services/legal-and-ip");
    await expect(page.getByText("Important notice")).toBeVisible();
    await expect(page.getByText(/Bar Council of India/).first()).toBeVisible();
  });

  test("blog post table of contents links resolve to headings", async ({ page }) => {
    await page.goto("/insights/demo-questions-before-entering-india");
    const toc = page.getByRole("navigation", { name: "On this page" });
    const hrefs = await toc
      .getByRole("link")
      .evaluateAll((els) => els.map((e) => e.getAttribute("href")));
    expect(hrefs.length).toBeGreaterThan(1);
    for (const h of hrefs) await expect(page.locator(h!)).toHaveCount(1);
  });

  test("demo posts are not indexed", async ({ page }) => {
    await page.goto("/insights/demo-questions-before-entering-india");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("RSS feed and sitemap are served", async ({ request }) => {
    const rss = await request.get("/insights/rss.xml");
    expect(rss.headers()["content-type"]).toContain("application/rss+xml");
    expect(await rss.text()).toContain("<rss");

    const sitemap = await request.get("/sitemap.xml");
    const xml = await sitemap.text();
    expect(xml).toContain("/services/market-entry");
    expect(xml).not.toContain("/insights/demo-");
  });

  test("security headers are set", async ({ request }) => {
    const res = await request.get("/");
    const h = res.headers();
    expect(h["content-security-policy"]).toContain("default-src 'self'");
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["x-frame-options"]).toBe("DENY");
  });
});

test.describe("cookie banner before hydration", () => {
  test("is in the first paint for new visitors and absent for returning ones", async ({
    browser,
    baseURL,
  }) => {
    // JavaScript off except the inline pre-paint script is not possible, so check the
    // server HTML plus the attribute the script sets, before React hydrates.
    const fresh = await browser.newContext();
    const p1 = await fresh.newPage();
    await p1.goto("/contact", { waitUntil: "commit" });
    await p1.waitForSelector("[data-consent-banner]", { state: "attached" });
    expect(await p1.getAttribute("html", "data-consent")).toBe("pending");
    await fresh.close();

    const returning = await browser.newContext();
    await returning.addCookies([
      { name: "dxtr_consent", value: "2026-12-draft-1|0|1800000000", url: baseURL! },
    ]);
    const p2 = await returning.newPage();
    await p2.goto("/contact");
    expect(await p2.getAttribute("html", "data-consent")).toBe("set");
    await expect(p2.locator("[data-consent-banner]")).toHaveCount(0);
    await returning.close();
  });

  test("stays hidden without JavaScript", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.locator("[data-consent-banner]")).toBeHidden();
    await ctx.close();
  });
});
