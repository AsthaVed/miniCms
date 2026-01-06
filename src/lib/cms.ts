import type { Post } from "./store";

export async function getPosts(baseUrl: string): Promise<Post[]>{
    const res = await fetch(`http://localhost:3000/api/posts`, {
        cache: "force-cache",
    })

    if(!res.ok) throw new Error("Failed to fetch posts");
    return res.json();

}

export async function getPostFresh(baseUrl: string, id: string){
    const res = await fetch(`http://localhost:3000/api/posts?id=${encodeURIComponent(id)}`, {
        cache: "no-store",
    });
    
    if(!res.ok) throw new Error("Failed to fetch posts");
    return res.json();
}