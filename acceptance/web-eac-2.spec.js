import { test, expect } from "@playwright/test";

const WEB_URL = process.env.HARNESS_TARGET_WEB_URL;
const RUN = process.env.HARNESS_EXECUTION_ID;

test.use({ extraHTTPHeaders: { "X-Acceptance-Criterion": "EAC-2" } });

test("EAC-2: after two items are saved the page shows the count", async ({ page }) => {
  await page.goto(WEB_URL);

  const count = page.locator('[data-testid="eac-2-saved-count"]');
  await expect(count).toBeVisible();

  // The target may hold other records: read the count before saving.
  const before = (await count.textContent()) ?? "";
  const match = /^(\d+) saved items?$/.exec(before.trim());
  expect(match, `count text before saving: "${before}"`).not.toBeNull();
  const n = Number(match[1]);

  for (const suffix of ["a", "b"]) {
    const input = page.locator('[data-testid="title-input"]');
    const button = page.locator('[data-testid="save-button"]');
    await expect(input).toBeVisible();
    await input.fill(`eac2 ${RUN} ${suffix}`);
    await expect(button).toBeEnabled();
    await button.click();
    await expect(input).toHaveValue("");
  }

  await expect(count).toHaveText(`${n + 2} saved items`);
});
