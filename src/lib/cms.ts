import type { Post } from "./store";

export async function getPosts(baseUrl: string): Promise<Post[]>{
    const res = await fetch(`${baseUrl}/api/posts`, {
        cache: "force-cache",
    })

    if(!res.ok) throw new Error("Failed to fetch posts");
    return res.json();

}

export async function getPostFresh(baseUrl)