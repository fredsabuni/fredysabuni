import { test, expect, type Page } from "@playwright/test";

/**
 * End-to-end walk of the "blackbox" — the Build-your-path engine.
 * Drives the same route a visitor takes: idle → 4 questions → building
 * animation → tailored result → the two fixes we just made (progress bar,
 * "Change last answer", one-time brief handoff into the contact form).
 */

// An option button holds its label plus a mono hint, so match by label text.
function option(page: Page, label: string) {
  return page.getByRole("button").filter({ hasText: label });
}

test("visitor builds a path and carries it into the contact form", async ({ page }) => {
  await page.goto("/");

  // The hero CTA is the visitor's entry point — click it to reach the builder.
  await page.getByRole("link", { name: "Build Your Path" }).click();
  const section = page.locator("#path");
  await expect(section.getByText("Build your path")).toBeInViewport();

  // --- idle → begin ---
  await section.getByRole("button", { name: /^Begin/ }).click();

  // --- Q1: industry ---
  await expect(page.getByRole("heading", { name: "What are you building?" })).toBeVisible();
  await option(page, "A fintech or payments product").click();

  // --- Q2: stage ---
  await expect(page.getByRole("heading", { name: "Where are you right now?" })).toBeVisible();
  await option(page, "It is still an idea in my head").click();

  // --- Q3: priority ---
  await expect(page.getByRole("heading", { name: "What matters most on this build?" })).toBeVisible();
  await option(page, "Getting to market fast").click();

  // --- Q4: need — answering the last one kicks off the build sequence ---
  await expect(page.getByRole("heading", { name: "What do you need from me?" })).toBeVisible();
  await option(page, "Hands-on product and build").click();

  // --- building animation ---
  await expect(page.getByText("Compiling your path")).toBeVisible();

  // --- result: a fintech path matched to SPENN ---
  await expect(page.getByText("Your path", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: /how I would build your fintech product/i })).toBeVisible();
  await expect(page.getByText("SPENN / SpennX")).toBeVisible();
  // idea-stage enters at step 01 "Discovery"
  await expect(page.getByText("Start here")).toBeVisible();

  // --- fix #1: "Change last answer" actually returns to the last question ---
  await page.getByRole("button", { name: /Change last answer/ }).click();
  await expect(page.getByRole("heading", { name: "What do you need from me?" })).toBeVisible();

  // pick a different answer → a new result composes
  await option(page, "Strategy and direction").click();
  await expect(page.getByText("Compiling your path")).toBeVisible();
  await expect(page.getByText(/focused strategy engagement/i)).toBeVisible();

  // --- hand off to contact ---
  await page.getByRole("link", { name: /Take this to Fredy/ }).click();
  await expect(page).toHaveURL(/\/contact/);

  // brief is prefilled from the path...
  const message = page.locator('textarea[name="message"]');
  await expect(message).toHaveValue(/From the path builder/);
  await expect(page.getByText(/Prefilled from your path/)).toBeVisible();

  // --- fix #3: the brief is consumed once — reload shows an empty form ---
  await page.reload();
  await expect(page.locator('textarea[name="message"]')).toHaveValue("");
});
