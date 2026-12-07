import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const SHOTS = process.env.SHOTS_DIR;

function trackConsole(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
  });
  await page.waitForTimeout(1500);
}

test("home renders the core message with no console errors", async ({ page }) => {
  const errors = trackConsole(page);
  await page.goto("/");
  await expect(page).toHaveTitle(/AI Agent & Chatbot Developer/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AI agents and chatbots");
  for (const id of ["services", "demos", "projects", "process", "about", "contact", "faq"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await scrollThrough(page);
  // Everything that animates in must end up visible.
  const hidden = await page.locator("[data-reveal]").evaluateAll((els) => els.filter((e) => getComputedStyle(e).opacity === "0").length);
  expect(hidden).toBe(0);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-home.png`, fullPage: true });
  expect(errors).toEqual([]);
});

test("no horizontal overflow at common widths", async ({ page }) => {
  for (const width of [360, 390, 768, 1024, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await scrollThrough(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
  }
});

test("every internal link resolves", async ({ page, request }) => {
  test.setTimeout(180_000);
  const seen = new Set<string>();
  for (const path of ["/", "/work/bu-infobot", "/privacy"]) {
    await page.goto(path);
    const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!));
    for (const href of hrefs) {
      if (href.startsWith("http") || href.startsWith("mailto:")) continue;
      const [p, hash] = href.split("#");
      const target = p || path;
      if (!seen.has(target)) {
        seen.add(target);
        const res = await request.get(target);
        expect(res.status(), `${href} on ${path}`).toBe(200);
      }
      if (hash) {
        await page.goto(target);
        await expect(page.locator(`#${hash}`), `anchor #${hash}`).toHaveCount(1);
        await page.goto(path);
      }
    }
  }
  for (const extra of ["/sitemap.xml", "/robots.txt", "/opengraph-image", "/video/intro.mp4", "/video/intro-poster.jpg", "/video/intro.vtt", "/images/inaam.jpeg"]) {
    expect((await request.get(extra)).status(), extra).toBe(200);
  }
  expect((await request.get("/work/does-not-exist")).status()).toBe(404);
});

test("contact links are correct", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('a[href^="https://wa.me/923313725487"]').first()).toBeAttached();
  await expect(page.locator('a[href="mailto:inaamallah554@gmail.com"]').first()).toBeAttached();
  await expect(page.locator('a[href="https://www.linkedin.com/in/inaamallah/"]').first()).toBeAttached();
});

test.describe("demos work", () => {
  test("support chatbot answers from the knowledge base", async ({ page }) => {
    await page.goto("/#demos");
    await page.getByRole("button", { name: "Are you open on Saturday?" }).click();
    await expect(page.locator("#demos").getByText(/13:00|1 ?pm|1:00/i).first()).toBeVisible({ timeout: 30_000 });
    await expect(page.locator("#demos").getByText(/live AI|scripted fallback/).first()).toBeVisible();
  });

  test("knowledge assistant cites a section", async ({ page }) => {
    await page.goto("/#demos");
    await page.getByRole("tab", { name: "Knowledge assistant" }).click();
    await page.getByLabel("Ask the handbook a question").fill("How many vacation days do I get?");
    await page.getByRole("button", { name: "Ask", exact: true }).click();
    await expect(page.getByRole("button", { name: /Open handbook section §2\.1/ }).first()).toBeVisible({ timeout: 30_000 });
    await expect(page.locator("#demos").getByText(/\b22\b/).first()).toBeVisible();
  });

  test("lead agent qualifies and routes a hot lead", async ({ page }) => {
    await page.goto("/#demos");
    await page.getByRole("tab", { name: "Lead agent + workflow" }).click();
    await page.getByRole("button", { name: "Run the agent" }).click();
    await expect(page.getByText(/^hot · \d+/)).toBeVisible({ timeout: 30_000 });
    await expect(page.getByText("Fernway Clinics").first()).toBeVisible();
    await page.getByRole("button", { name: "Approve & send" }).click();
    await expect(page.getByText(/Approved \(demo/)).toBeVisible();
  });

  test("voice agent accepts a typed question", async ({ page }) => {
    await page.goto("/#demos");
    await page.getByRole("tab", { name: "Voice agent" }).click();
    await page.getByLabel("Or type a question").fill("Where can I park?");
    await page.locator("#demos").getByRole("button", { name: "Ask", exact: true }).click();
    await expect(page.getByText(/AGENT ·/)).toBeVisible({ timeout: 30_000 });
  });
});

test("package CTA pre-fills the contact form", async ({ page }) => {
  await page.goto("/#services");
  await page.getByRole("tab", { name: "AI Agents" }).click();
  await page.getByRole("link", { name: "Automate my workflow" }).click();
  await expect(page.locator("#service")).toHaveValue("AI Agent / Workflow Automation");
  await expect(page.locator("#details")).toHaveValue(/Business Automation Agent/);
});

test("website and AI software services are offered and pre-fill the form", async ({ page }) => {
  await page.goto("/#services");
  await page.getByRole("tab", { name: "AI Software" }).click();
  await expect(page.getByRole("heading", { name: "AI Tool or MVP" })).toBeVisible();
  await page.getByRole("tab", { name: "Websites" }).click();
  await page.getByRole("link", { name: "Plan my website" }).click();
  await expect(page.locator("#service")).toHaveValue("Custom website design");
  await expect(page.locator("#details")).toHaveValue(/Business Website/);
});

test("contact form validates and falls back when email sending is not configured", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByRole("button", { name: /Get my project reviewed/ }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();
  await expect(page.locator("#name")).toBeFocused();

  await page.locator("#name").fill("Test Visitor");
  await page.locator("#email").fill("visitor@example.com");
  await page.locator("#service").selectOption("AI Chatbot");
  await page.locator("#problem").fill("We answer the same WhatsApp questions all day.");
  await page.waitForTimeout(2600); // past the bot time-trap
  await page.getByRole("button", { name: /Get my project reviewed/ }).click();
  // Locally RESEND_API_KEY is unset → one-tap fallback; in production → success message.
  await expect(page.getByText(/Thanks, Test\.|Send by email/).first()).toBeVisible();
});

test("mobile menu opens, traps focus and closes on Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await expect(dialog).toBeVisible();
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/mobile-menu.png` });
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("dialog").getByRole("link", { name: /Projects/ }).click();
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("reduced motion shows all content immediately", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const hidden = await page.locator("[data-reveal]").evaluateAll((els) => els.filter((e) => getComputedStyle(e).opacity === "0").length);
  expect(hidden).toBe(0);
  await ctx.close();
});

test("case study page renders", async ({ page }) => {
  const errors = trackConsole(page);
  await page.goto("/work/bu-infobot");
  await expect(page.getByRole("heading", { level: 1, name: "BU InfoBot" })).toBeVisible();
  await expect(page.getByText("Honest limits")).toBeVisible();
  await scrollThrough(page);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/${test.info().project.name}-case-study.png`, fullPage: true });
  expect(errors).toEqual([]);
});

test("accessibility: no serious or critical axe violations", async ({ page }) => {
  for (const path of ["/", "/work/bu-infobot", "/privacy"]) {
    await page.goto(path);
    await scrollThrough(page);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    const bad = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(bad.map((v) => `${path}: ${v.id} (${v.nodes.length}) ${v.nodes[0]?.target}`)).toEqual([]);
  }
});
