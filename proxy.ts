// import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";

const AUTH_ROUTES = ["/login", "/register"];

const PUBLIC_ROUTES = ["/", "/news", "/login", "/register"];

export const proxy = async (request: NextRequest) => {
    const pathName = request.nextUrl.pathname;

    // First approach to get accessToken
    // const cookieStore = await cookies();

    // const accessToken = cookieStore.get("accessToken");

    // Second approach to get accessToken
    const accessToken = request.cookies.get("accessToken")?.value;

    const decodedToken = accessToken
        ? (jwt.decode(accessToken) as JwtPayload)
        : null;

    const userRole = decodedToken ? decodedToken.role : null;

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
        return NextResponse.redirect(new URL("/login", request.url));
    }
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
