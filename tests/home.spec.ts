import { expect, test } from "@playwright/test";

test("home page exposes the tool directory", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /browser tools/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /JSON Formatter/i }).first()).toBeVisible();
});

test("json formatter tool renders and formats sample JSON", async ({ page }) => {
  await page.goto("/json-formatter");
  await page.getByRole("button", { name: "Format" }).click();
  await expect(page.locator("pre").filter({ hasText: '"profile"' })).toBeVisible();
});

test("phase 2 workflow page renders with parent tool", async ({ page }) => {
  await page.goto("/jwt-exp-checker");
  await expect(page.getByRole("heading", { exact: true, name: "JWT Exp Checker" })).toBeVisible();
  await expect(page.getByPlaceholder(/Paste a JWT/)).toBeVisible();
});
