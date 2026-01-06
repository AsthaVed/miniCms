export const dynamic = "force-dynamic";

async function trigger() {
  "use server";

  const res = await fetch("http://localhost:3000/api/revalidate", {
    method: "POST",
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to revalidate");
}

export default function AdminPage() {
  return (
    <main>
      <h1>Admin</h1>

      <form action={trigger}>
        <button type="submit">
          Update content + Revalidate /posts
        </button>
      </form>
    </main>
  );
}
