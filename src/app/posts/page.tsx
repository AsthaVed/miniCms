import Link from "next/link";
import { store } from "@/lib/store";

export const revalidate = 60;

export default function PostsPage() {
  const posts = store.posts;

  return (
    <main>
      <h1>Posts (SSG + ISR)</h1>

      <ul>
        {posts.map((p) => (
          <li key={p.id}>
            <Link href={`/posts/${p.id}`}>{p.title}</Link>
          </li>
        ))}
      </ul>

      <p>
        Go to <Link href="/admin">/admin</Link> to update content
      </p>
    </main>
  );
}
