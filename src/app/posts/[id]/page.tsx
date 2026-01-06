import Link from "next/link";
import { notFound } from "next/navigation";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function PostDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const post = store.posts.find(
    (p) => p.id === Number(params.id)
  );

  if (!post) notFound();

  return (
    <main>
      <Link href="/posts">Back</Link>

      <h1>{post.title}</h1>
      <p>{post.content}</p>

      <p>SSR page (no cache)</p>
    </main>
  );
}
