import { expect, test } from "@playwright/test";

test("adds an item", async ({ page }) => {
    const title = `Item ${Date.now()}`;

    await page.goto("/");
    await page.getByLabel("Title").fill(title);
    await page.getByRole("button", { name: "Add" }).click();

    await expect(page.getByRole("listitem").filter({ hasText: title })).toBeVisible();
});
