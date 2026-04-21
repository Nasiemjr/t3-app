import { getSession } from "~/server/better-auth/server";
import { api } from "~/trpc/server";

export default async function Home() {
	const session = await getSession();

	if (session) {
		void api.post.getLatest.prefetch();
	}

	return (
		<>TODO</>
	);
}
