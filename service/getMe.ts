"use server";

import { cookies } from "next/headers";

export const getMe = async () => {
    const cookieStore = await cookies();

    const accessToken = cookieStore.get("accessToken")?.value;

    if (!accessToken) {
        // throw new Error("User Not Logged In!");

        return {
            success: false,
            message: "User Not Logged In.",
        };
    }

    const res = await fetch(`${process.env.BACKEND_API_URL}/api/user/profile`, {
        headers: {
            Authorization: accessToken as unknown as string,
            // Authorization: `Bearer ${accessToken}`
            // Authorization: `${accessToken}`

            // Cookie: `accessToken= ${accessToken}`,
        },
    });

    const result = res.json();

    return result;
};
