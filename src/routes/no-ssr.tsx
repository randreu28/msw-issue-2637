import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

type Post = {
	id: number;
	title: string;
	body: string;
	userId: number;
};

export const Route = createFileRoute("/no-ssr")({
	component: PostList,
	loader: async () => {
		const response = await fetch("https://jsonplaceholder.typicode.com/posts");
		return response.json() as Promise<Post[]>;
	},
	// This is the only difference from the index route
	ssr: false,
});

function PostList() {
	const posts = Route.useLoaderData();
	const [counter, setCounter] = useState(0);
	return (
		<div className="max-w-4xl mx-auto my-8 p-4 border border-gray-200 rounded-lg bg-gray-50">
			<h1 className="text-2xl font-bold">Posts</h1>
			<button
				type="button"
				className="bg-blue-500 text-white px-4 py-2 rounded-md my-4"
				onClick={() => setCounter(counter + 1)}
			>
				You have clicked {counter} times
			</button>
			<ul className="space-y-2">
				{posts.slice(0, 20).map((post) => (
					<li key={post.id}>
						<Link
							to="/$id"
							params={{ id: String(post.id) }}
							className="text-blue-600 hover:underline"
						>
							{post.title}
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
}
