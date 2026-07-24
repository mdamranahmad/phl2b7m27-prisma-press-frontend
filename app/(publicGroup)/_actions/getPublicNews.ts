import { cookies } from "next/headers";

export const getPublicNews = async () => {
    const cookieStore = await cookies();

    const accessToken = cookieStore.get("accessToken")?.value || null;

    if (!accessToken) {
        return { success: false, message: "User not loggen in!" };
    }

    const res = await fetch(`${process.env.BACKEND_API_URL}/api/posts`, {
        headers: { cookie: `accessToke=${accessToken}` },
        cache: "force-cache",
        next: {
            revalidate: 60 * 60 * 24,
        },
    });

    const result = await res.json();

    return result;
};
