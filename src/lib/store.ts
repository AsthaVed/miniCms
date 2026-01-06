import { version } from "os";

export type Post = {id: number, title: string, content: string}

type Store = {
    version: number;
    posts: Post[];
}

const globalForStore = globalThis as { __miniCmsStore? : Store};

if(!globalForStore.__miniCmsStore){
    globalForStore.__miniCmsStore = {
        version: 1,
        posts: [
            { "id": 1, "title": "Hello Next.js", "content": "SSR vs SSG explained" },
            { "id": 2, "title": "Caching in Next.js", "content": "Revalidate wisely" }
        ],
    };
}

export const store = globalForStore.__miniCmsStore

export function content(){
    store.version += 1;
    store.posts = store.posts.map((p) => ({
        ...p,
        title: `${p.title} (v${store.version})`,
        content: `${p.content} - updated at ${new Date().toISOString()}`
    }))

    return { version: store.version, posts: store.posts};
}