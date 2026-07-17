import { METHODS } from "http";
import { cacheLife, revalidateTag } from "next/cache";

export const getBlogs = async () => {
    const posts = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        cache: "force-cache",
        next: { revalidate: 60 * 60 * 24, tags: ["posts"] },
    });

    const postData = await posts.json();

    console.log(postData);

    return postData;
};

const renewBlgCache = () => {
    // revalidateTag("posts", "max");
    revalidateTag("posts", {
        expire: 60 * 60 * 24 * 7,
    });
};
