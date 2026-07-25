"use server";

import { cookies } from "next/headers";

export const getNewRefreshToken = async () => {
    const cookieStore = await cookies();

    const refreshToken = cookieStore.get("refreshToken")?.value;

    if (!refreshToken) {
        // throw new Error("User Not Logged In!");

        return {
            success: false,
            message: "Refresh token not found.",
        };
    }

    const res = await fetch(
        `${process.env.BACKEND_API_URL}/api/auth/refresh-login`,
        {
            method: "POST",
            headers: {
                Cookie: `refreshToken= ${refreshToken}`,
            },

            cache: "no-cache",
        },
    );

    const result = await res.json();

    return result;
};
