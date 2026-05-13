import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

type Post = {
	id: number;
	title: string;
	body: string;
	userId: number;
};

export const Route = createFileRoute("/$id")({
	component: PostDetail,
	loader: async ({ params }) => {
		const response = await fetch(
			`https://jsonplaceholder.typicode.com/posts/${params.id}`,
		);
		if (!response.ok) {
			throw new Error("Post not found");
		}
		return response.json() as Promise<Post>;
	},
});

function PostDetail() {
	const post = Route.useLoaderData();
	const [counter, setCounter] = useState(0);

	return (
		<div className="max-w-4xl mx-auto my-8 p-4 border border-gray-200 rounded-lg bg-gray-50">
			<Link to="/" className="text-blue-600 underline mb-4 inline-block">
				← All posts
			</Link>
			<article>
				<h1 className="text-2xl font-bold mb-2">{post.title}</h1>
				<p className="text-gray-600 text-sm mb-4">Post #{post.id}</p>
				<p className="whitespace-pre-wrap">{post.body}</p>
			</article>

			<button
				type="button"
				className="bg-blue-500 text-white px-4 py-2 rounded-md mt-4"
				onClick={() => setCounter(counter + 1)}
			>
				You have clicked {counter} times
			</button>
		</div>
	);
}
