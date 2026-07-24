"use server";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";

type PostState = {
    success: true;
    statusCode: number;
    message: string;
    data: Record<string, any>;
};

export const createPost = async (prevState: PostState, formdata: FormData) => {
    const payload = {
        title: formdata.get("title"),
        content: formdata.get("content"),
        thumbnail: formdata.get("thumbnail"),
        tags: formdata.get("tags")?.toString().split(", "),
        isPremium: formdata.get("isPremium") === "on",
    };

    console.log("payload: ", payload);

    const cookieStore = await cookies();

    console.log("cookieStore: ", cookieStore);

    const accessToken = cookieStore.get("accessToken")?.value || null;

    console.log("accessToken: ", accessToken);

    if (!accessToken) {
        return {
            success: false,
            message: "User not logged in!",
        };
    }

    const res = await fetch(`${process.env.BACKEND_API_URL}/api/posts`, {
        method: "POST",
        headers: {
            cookie: `accessToken=${accessToken}`,
            "content-type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    const result = await res.json();

    console.log("result, ", result);

    if (result.success) {
        revalidateTag("my-posts", "max");
    }

    if (result.success && result.data.isPremium) {
        revalidateTag("premium-posts", "max");
    } else {
        revalidateTag("public-posts", "max");
    }

    return result;
};

export const getMyPosts = async () => {
    const cookieStore = await cookies();

    const accessToken = cookieStore.get("accessToken")?.value || null;

    if (!accessToken) {
        return {
            success: false,
            message: "User not logged in!",
        };
    }

    const res = await fetch(
        `${process.env.BACKEND_API_URL}/api/posts/my-posts`,
        {
            headers: { cookie: `accessToken=${accessToken}` },
            cache: "force-cache",
            next: {
                revalidate: 60 * 60 * 24,
                tags: ["my-posts"],
            },
        },
    );
    const result = res.json();

    return result;
};
