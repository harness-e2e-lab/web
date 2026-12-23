import { test, expect } from "@playwright/test";

const WEB_URL = process.env.HARNESS_TARGET_WEB_URL;
const API_URL = process.env.HARNESS_TARGET_API_URL;
const RUN = process.env.HARNESS_EXECUTION_ID;
const HEADERS = { "X-Acceptance-Criterion": "EAC-2" };

test.use({ extraHTTPHeaders: HEADERS });

test("EAC-2: after two items are saved the page shows the count", async ({ page, request }) => {
  const count = page.locator('[data-testid="eac-2-saved-count"]');

  // The target may hold other records: read the count before saving.
  await page.goto(WEB_URL);
  await expect(count).toBeVisible();
  const before = ((await count.textContent()) ?? "").trim();
  const match = /^(\d+) saved items?$/.exec(before);
  expect(match, `count text before saving: "${before}"`).not.toBeNull();
  const n = Number(match[1]);

  // Save two items through the api; the page exposes no eac-2 test ids for its form.
  for (const suffix of ["a", "b"]) {
    const res = await request.post(`${API_URL}/items`, {
      headers: HEADERS,
      data: { title: `eac2 ${RUN} ${suffix}` },
    });
    expect(res.ok(), `POST /items status ${res.status()}`).toBe(true);
  }

  await page.reload();
  await expect(count).toBeVisible();
  await expect(count).toHaveText(`${n + 2} saved items`);
});
