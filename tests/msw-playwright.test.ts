import { HttpResponse, http } from "msw";
import { test } from "./playwright.setup";
import { expect } from "@playwright/test";

const postsUrl = "https://jsonplaceholder.typicode.com/posts";

const mockedPosts = [
	{
		userId: 1,
		id: 1,
		title: "Mocked post title 1",
		body: "Mocked post body 1",
	},
	{
		userId: 1,
		id: 2,
		title: "Mocked post title 2",
		body: "Mocked post body 2",
	},
];

test.describe("Runs mocking on both server and client", () => {
	test("mocks client-side fetch", async ({ network, page }) => {
		network.use(
			http.get(postsUrl, () => {
				return HttpResponse.json(mockedPosts);
			}),
		);

		await page.goto("/no-ssr");
		await expect(page.getByText("Mocked post title 1")).toBeVisible();
		await expect(page.getByText("Mocked post title 2")).toBeVisible();
	});

	test("mocks server-side fetch", async ({
		network,
		page,
	}) => {
		network.use(
			http.get(postsUrl, () => {
				return HttpResponse.json(mockedPosts);
			}),
		);

		await page.goto("/");
		await expect(page.getByText("Mocked post title 1")).toBeVisible();
		await expect(page.getByText("Mocked post title 2")).toBeVisible();
	});
});
