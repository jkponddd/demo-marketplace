import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
    const token = await getToken({
        req,
        secret: process.env.NEXTAUTH_SECRET,
    });

    const { pathname } = req.nextUrl;

    // Admin guard
    if (pathname.startsWith("/admin")) {
        if (!token || token.role !== "ADMIN") {
            return NextResponse.redirect(new URL("/", req.url));
        }
    }

    // Seller guard
    if (pathname.startsWith("/seller")) {
        if (!token || token.role !== "SELLER") {
            return NextResponse.redirect(new URL("/", req.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/cart/:path*", "/checkout/:path*", "/orders/:path*"],
};

