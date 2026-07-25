import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { JwtPayload } from "jsonwebtoken";
import { jwtUtils } from "./utils/jwt";
import { getNewRefreshToken } from "./service/refreshToken";
import { getSubscriptionStatus } from "./app/(publicGroup)/_actions/getSubscriptionStatus";

const AUTH_ROUTES = ["/login", "/register"];

const PUBLIC_ROUTES = ["/", "/news", "/login", "/register"];
// const PUBLIC_ROUTES = ["/", "/news"];

export const proxy = async (request: NextRequest) => {
    const pathName = request.nextUrl.pathname;

    // First approach to get accessToken
    const cookieStore = await cookies();

    // const accessToken = cookieStore.get("accessToken");

    // Second approach to get accessToken
    let accessToken = request.cookies.get("accessToken")?.value;

    const getRefreshToken = request.cookies.get("refreshToken")?.value;

    let decodedAccessToken = accessToken
        ? jwtUtils.tokenVarification(
              accessToken,
              process.env.JWT_SECRET_KEY as string,
          )
        : null;

    const decodedRefreshToken = getRefreshToken
        ? jwtUtils.tokenVarification(
              getRefreshToken,
              process.env.JWT_REFRESH_SECRET_KEY as string,
          )
        : null;

    if (!decodedAccessToken?.success && decodedRefreshToken?.success) {
        const result = await getNewRefreshToken();

        if (result.success) {
            const newAccessToken = result.data;

            cookieStore.set("accessToken", newAccessToken, {
                httpOnly: true,
                maxAge: 60 * 60 * 24,
                sameSite: "lax",
            });

            accessToken = newAccessToken;

            decodedAccessToken = jwtUtils.tokenVarification(
                newAccessToken,
                process.env.JWT_SECRET_KEY as string,
            );
        }
    }

    if (!decodedAccessToken?.success) {
        // token expired or invalid, clear the cookies
        cookieStore.delete("accessToken");
        // return NextResponse.redirect(new URL("/login", request.url));
    }

    const userRole =
        decodedAccessToken?.success && decodedAccessToken.data
            ? (decodedAccessToken.data as JwtPayload).role
            : null;

    if (accessToken && AUTH_ROUTES.includes(pathName)) {
        if (userRole === "USER") {
            return NextResponse.redirect(new URL("/dashboard", request.url));
        } else if (userRole === "ADMIN") {
            return NextResponse.redirect(
                new URL("/admin-dashboard", request.url),
            );
        } else if (userRole === "AUTHOR") {
            return NextResponse.redirect(
                new URL("/author-dashboard", request.url),
            );
        } else {
            return NextResponse.redirect(new URL("/", request.url));
        }
    }

    const isPublicRoutes = PUBLIC_ROUTES.some(
        (route) => pathName === route || pathName.startsWith(route + "/"),
    );

    if (!accessToken && !isPublicRoutes) {
        const loginUrl = new URL("/login", request.url);

        loginUrl.searchParams.set(
            "redirectTo",
            pathName
        );

        return NextResponse.redirect(loginUrl);
    }

    // Authorizing Role Based Protection for Routes
    if (pathName.startsWith("/dashboard") && userRole !== "USER") {
        return NextResponse.redirect(new URL("/not-found", request.url));
    } else if (
        pathName.startsWith("/admin-dashboard") &&
        userRole !== "ADMIN"
    ) {
        return NextResponse.redirect(new URL("/", request.url));
    } else if (
        pathName.startsWith("/author-dashboard") &&
        userRole !== "AUTHOR"
    ) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    // const statusResult = await getSubscriptionStatus();

    // const isActive = Boolean(
    //     statusResult?.success && statusResult.data?.subscribed,
    // );

    if (pathName === "/premium") {
        const statusResult = await getSubscriptionStatus();

        const isActive = Boolean(
            statusResult?.success && statusResult.data?.subscribed,
        );
        if (!isActive) {
            return NextResponse.redirect(new URL("/payment", request.url));
        }
    }

    // if (pathName === "/payment") {
    //     if (isActive) {
    //         return NextResponse.redirect(new URL("/premium", request.url));
    //     }
    // }
    // return NextResponse.redirect(new URL("/", request.url));
    return NextResponse.next();
};

export const config = {
    matcher: [
        // "/dashboard/:path*",
        // "/admin-dashboard/:path*",
        // "/author-dashboard/:path*",
        // Exclude API routes, static files, image optimizations, and .png files
        "/((?!api|_next/static|favicon.ico|_next/image|.*\\.png$).*)",
    ],
};
