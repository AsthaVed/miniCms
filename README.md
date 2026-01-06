# Mini CMS – Next.js Caching & Revalidation Demo

This project demonstrates how caching, SSR, ISR, and on-demand
revalidation work in Next.js (App Router).

---

## Pages & Caching Strategy

### `/posts` – SSG + ISR (Cached Page)
- This page is statically generated.
- It uses Incremental Static Regeneration (ISR) with:
  `export const revalidate = 60`
- The page is cached to improve performance.
- Cache is automatically refreshed every 60 seconds.
- Cache can also be manually refreshed using on-demand revalidation.

**Why cached?**
- Blog/post listing does not change on every request.
- Caching improves speed and scalability.

---

### `/posts/[id]` – SSR (Not Cached)
- This page uses Server-Side Rendering.
- It is marked with:
  `export const dynamic = "force-dynamic"`
- Data is always fetched fresh from the store.
- No caching is used.

**Why SSR?**
- Individual post details should always show the latest content.
- This ensures users never see stale data.

---

### `/admin` – Server Action (No Cache)
- This page contains a Server Action.
- Clicking the button:
  - Updates content in the in-memory store.
  - Triggers on-demand revalidation for `/posts`.

**Why no cache?**
- Admin actions must always execute immediately.
- Cached behavior is not suitable for mutations.

---

## API Routes

### `/api/posts`
- Returns all posts or a single post by ID.
- Used for demonstration or external consumption.
- Not used internally by Server Components.

---

### `/api/revalidate`
- Updates content in the store.
- Calls `revalidatePath("/posts")`.
- Forces the cached `/posts` page to rebuild instantly.

---

## How Revalidation Works

1. `/posts` is cached using ISR.
2. Admin clicks the button on `/admin`.
3. A Server Action calls `/api/revalidate`.
4. Content is updated in memory.
5. `revalidatePath("/posts")` clears the cache.
6. Next request to `/posts` serves fresh content.

---

## Assumptions

- Data is stored in an in-memory store (no database).
- This is a demo project focused on caching behavior.
- In a real application knowing production DB and auth would be required.
- Server Components access data directly instead of calling internal APIs.

---

## Summary

| Route        | Strategy | Cached |
|-------------|----------|--------|
| `/posts`     | SSG + ISR | Yes |
| `/posts/[id]`| SSR       | No |
| `/admin`     | Server Action | No |
| `/api/*`     | API Routes | No |
