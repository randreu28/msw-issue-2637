import { HttpResponse, http } from "msw";

export const mockHandlers = [
	http.get("https://jsonplaceholder.typicode.com/posts", async () => {
		return HttpResponse.json([
			{
				userId: 1,
				id: 1,
				title: "This is mocked data title 1",
				body: "This is mocked data body 1",
			},
			{
				userId: 1,
				id: 2,
				title: "This is mocked data title 2",
				body: "This is mocked data body 2",
			},
		]);
	}),
	http.get("https://jsonplaceholder.typicode.com/posts/1", async () => {
		return HttpResponse.json({
			userId: 1,
			id: 1,
			title: "This is mocked data",
			body: "This is mocked data body ",
		});
	}),
	http.get("https://jsonplaceholder.typicode.com/posts/2", async () => {
		return HttpResponse.json({
			userId: 1,
			id: 2,
			title: "This is mocked data title 2",
			body: "This is mocked data body 2",
		});
	}),
];
