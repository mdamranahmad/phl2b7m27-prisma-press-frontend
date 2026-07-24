"use server";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";

type PostState = {
    success: true;
    statusCode: number;
    message: string;
    data: Record<string, any>;
};

export const updatePost = async (
    postId: string,
    prevState: PostState,
    formdata: FormData,
) => {
    const payload = {
        title: formdata.get("title") ?? "",
        content: formdata.get("content") ?? "",
        thumbnail: formdata.get("thumbnail") ?? "",
        tags: formdata.get("tags")?.toString().split(", ") ?? "",
        isPremium: formdata.get("isPremium") === "on",
    };

    const cookieStore = await cookies();

    const accessToken = cookieStore.get("accessToken")?.value || null;

    if (!accessToken) {
        return {
            success: false,
            message: "User not Logged in!",
        };
    }

    const res = await fetch(
        `${process.env.BACKEND_API_URL}/api/posts/${postId}`,
        {
            method: "PATCH",
            headers: {
                cookie: `accessToken=${accessToken}`,
                "content-type": "application/json",
            },
            body: JSON.stringify(payload),
        },
    );

    const result = await res.json();

    if (result.success) {
        revalidateTag("my-posts", {
            expire: 0,
        });
    }

    if (result.success && result.data?.isPremium) {
        revalidateTag("premium-posts", {
            expire: 0,
        });
    } else {
        revalidateTag("public-posts", {
            expire: 0,
        });
    }

    return result;
};

export const createPost = async (prevState: PostState, formdata: FormData) => {
    const payload = {
        title: formdata.get("title"),
        content: formdata.get("content"),
        thumbnail: formdata.get("thumbnail"),
        tags: formdata.get("tags")?.toString().split(", "),
        isPremium: formdata.get("isPremium") === "on",
    };

    const cookieStore = await cookies();

    const accessToken = cookieStore.get("accessToken")?.value || null;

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

    if (result.success) {
        revalidateTag("my-posts", { expire: 0 });
    }

    if (result.success && result.data.isPremium) {
        revalidateTag("premium-posts", { expire: 0 });
    } else {
        revalidateTag("public-posts", { expire: 0 });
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
