import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const proxy = (request: NextRequest) => {
    const pathName = request.nextUrl.pathname;
    console.log("pathName: ", pathName);
    // console.log(request.nextUrl);
    // console.log("Proxy: ");
    return NextResponse.redirect(new URL("/", request.url));
};

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/admin-dashboard/:path*",
        "/author-dashboard/:path*",
    ],
};
