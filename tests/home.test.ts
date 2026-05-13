import { expect, test } from "@playwright/test";

test.describe("Home page", () => {
	test("home page loads and shows a list of mocked posts", async ({ page }) => {
		await page.goto("/");
		await expect(page.getByRole("heading", { name: "Posts" })).toBeVisible();

		const list = page.getByRole("list");
		await expect(list).toBeVisible();
		await expect(list.getByRole("listitem")).toHaveCount(2);
		await expect(
			page.getByRole("link", { name: "This is mocked data title 1" }),
		).toBeVisible();
		await expect(
			page.getByRole("link", { name: "This is mocked data title 2" }),
		).toBeVisible();
	});

	test("counter button increments on click", async ({ page }) => {
		await page.goto("/");
		// Wait for react hydration to complete
		await page.waitForTimeout(1000);
		const counter = page.getByRole("button", {
			name: /You have clicked \d+ times/,
		});
		await expect(counter).toBeVisible();
		await expect(counter).toHaveText(/You have clicked 0 times/);
		await counter.click();
		await expect(counter).toHaveText(/You have clicked 1 times/);
	});
});
