import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const proxy = (request: NextRequest) => {
    const pathName = request.nextUrl.pathname;
    console.log("pathName: ", pathName);
    // console.log(request.nextUrl);
    // console.log("Proxy: ");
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
