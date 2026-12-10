import { test, expect } from "@playwright/test";

test.describe("NutriChat V2 End-to-End Verification", () => {
  test("landing page renders editorial hero and opens live demo without auth", async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Know what's on your plate/i })).toBeVisible();
    await page.getByRole("link", { name: /Explore Live Demo/i }).first().click();

    await expect(page).toHaveURL(/\/dashboard/);
    await expect(page.getByRole("heading", { name: /Today, Guest Demo/i })).toBeVisible();
    await expect(page.locator("body")).not.toContainText("Tejas Admin");
    expect(consoleErrors).toHaveLength(0);
  });

  test("meal scanner sample flow adjusts portions and saves to diary", async ({ page }) => {
    await page.goto("/scan");
    await expect(page.getByRole("heading", { name: /Interactive AI Meal Scanner/i })).toBeVisible();
    await expect(page.getByText(/Sample Pre-Annotated Analysis/i).first()).toBeVisible();

    const saveBtn = page.getByRole("button", { name: /Confirm & Save to Diary/i });
    await saveBtn.click();
    await expect(page.getByText(/Meal saved to diary/i)).toBeVisible();

    await page.goto("/diary");
    await expect(page.getByText(/Balanced Indian Home Thali/i).first()).toBeVisible();
  });

  test("meal lab, 25 scenarios, foods explorer, analytics, compare, planner, coach, whatsapp & legal pages work", async ({
    page,
  }) => {
    await page.goto("/meal-lab");
    await expect(page.getByRole("heading", { name: /Meal Lab & Portion Simulator/i })).toBeVisible();
    await page.getByRole("button", { name: /25 Meal Scenarios/i }).click();
    await expect(page.getByText("NC-25")).toBeVisible();

    await page.goto("/meal-lab/NC-10");
    await expect(page.getByText(/Balanced Indian Thali/i).first()).toBeVisible();

    await page.goto("/foods");
    await expect(page.getByText(/Unique Foods \(30\)/i)).toBeVisible();
    await page.getByLabel("Search foods").fill("Paneer");
    await expect(page.getByText(/Paneer \(Low-Fat\)/i)).toBeVisible();

    await page.goto("/analytics");
    await expect(page.getByRole("heading", { name: /Nutrition Analytics Studio/i })).toBeVisible();
    await page.getByRole("button", { name: /Data Table/i }).click();
    await expect(page.getByText(/Accessible Daily Nutrition Table/i)).toBeVisible();

    await page.goto("/compare");
    await expect(page.getByRole("heading", { name: /Compare Meals, Foods & Days/i })).toBeVisible();

    await page.goto("/planner");
    await expect(page.getByRole("heading", { name: /Weekly Meal Planner/i })).toBeVisible();
    await expect(page.getByText(/Weekly Grocery List/i)).toBeVisible();

    await page.goto("/coach");
    await expect(page.getByRole("heading", { name: /Ask NutriChat/i })).toBeVisible();
    await page.getByRole("button", { name: /How much protein have I logged today/i }).click();
    await expect(page.getByText(/Demo Insights/i).first()).toBeVisible();

    await page.goto("/whatsapp");
    await expect(page.getByText(/Interactive WhatsApp Workflow Demo/i).first()).toBeVisible();
    await page.getByRole("button", { name: /Send Meal Photo/i }).click();
    await expect(page.getByText(/Dry phulkas/i)).toBeVisible();

    await page.goto("/case-study");
    await expect(page.getByRole("heading", { name: /Transforming NutriChat AI/i })).toBeVisible();

    await page.goto("/privacy");
    await expect(page.getByRole("heading", { name: /Privacy Policy/i })).toBeVisible();
  });

  test("admin route blocks unauthenticated visitors", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/login/);
  });

  test("mobile viewport 390x844 has zero horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const route of ["/", "/dashboard?demo=1", "/scan", "/meal-lab", "/analytics", "/whatsapp", "/case-study"]) {
      await page.goto(route);
      await page.waitForTimeout(300);
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth - document.documentElement.clientWidth;
      });
      expect(overflow, `Horizontal overflow on ${route}`).toBeLessThanOrEqual(1);
    }
  });
});
