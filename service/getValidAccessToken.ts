"use server";

import { jwtUtils } from "@/utils/jwt";
import { cookies } from "next/headers";
import { getNewRefreshToken } from "./refreshToken";

export const getValidAccessToken = async () => {
    const cookieStore = await cookies();

    let accessToken = cookieStore.get("accessToken")?.value || null;
    const refreshToken = cookieStore.get("refreshToken")?.value || null;

    if (!accessToken && !refreshToken) {
        return {
            success: false,
            message: "User not logged in!",
        };
    }

    const decodedAccessToken = accessToken
        ? jwtUtils.tokenVarification(
              accessToken,
              process.env.JWT_SECRET_KEY as string,
          )
        : null;

    if (decodedAccessToken?.success) {
        return {
            success: true,
            data: accessToken,
        };
    }

    const decodedRefreshToken = refreshToken
        ? jwtUtils.tokenVarification(
              refreshToken,
              process.env.JWT_REFRESH_SECRET_KEY as string,
          )
        : null;

    if (decodedRefreshToken?.success) {
        const result = await getNewRefreshToken();

        if (result?.success && result?.data) {
            const newAccessToken = result.data;

            cookieStore.set("accessToken", newAccessToken, {
                httpOnly: true,
                maxAge: 60 * 60 * 24,
                sameSite: "lax",
            });

            return {
                success: true,
                data: newAccessToken,
            };
        }
    }

    return {
        success: false,
        message: "Session expired. PLease log in again",
        data: null,
    };
};
