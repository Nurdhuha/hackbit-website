import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // 1. Skip static assets, API routes, and system files
    if (
        pathname.startsWith("/_next") ||
        pathname.startsWith("/api") ||
        pathname.includes(".") ||
        pathname === "/favicon.ico"
    ) {
        return NextResponse.next();
    }

    const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
    const isEnPath = pathname === "/en" || pathname.startsWith("/en/");

    // Allow local dev testing via ?geo=US or ?geo=ID
    const testGeo = request.nextUrl.searchParams.get("geo");

    // Vercel / Cloudflare edge geolocation headers
    const country =
        testGeo ||
        request.headers.get("x-vercel-ip-country") ||
        request.headers.get("cf-ipcountry") ||
        "ID";

    // 2. Handle visitors who already have a saved preference
    if (cookieLocale === "en") {
        if (!isEnPath && pathname === "/") {
            const redirectUrl = request.nextUrl.clone();
            redirectUrl.pathname = "/en";
            return NextResponse.redirect(redirectUrl);
        }
        return NextResponse.next();
    }

    if (cookieLocale === "id") {
        // If user already preferred Indonesian and lands on /en,
        // treat as explicit visit to /en and update cookie
        if (isEnPath) {
            const response = NextResponse.next();
            response.cookies.set("NEXT_LOCALE", "en", {
                path: "/",
                maxAge: 60 * 60 * 24 * 365,
                sameSite: "lax",
            });
            return response;
        }
        return NextResponse.next();
    }

    // 3. First-time visitor (no cookie yet) -> check country origin
    const isOverseas = country.toUpperCase() !== "ID";

    if (isOverseas) {
        // Overseas IP -> English version
        if (!isEnPath && pathname === "/") {
            const redirectUrl = request.nextUrl.clone();
            redirectUrl.pathname = "/en";
            const response = NextResponse.redirect(redirectUrl);
            response.cookies.set("NEXT_LOCALE", "en", {
                path: "/",
                maxAge: 60 * 60 * 24 * 365,
                sameSite: "lax",
            });
            return response;
        }

        const response = NextResponse.next();
        response.cookies.set("NEXT_LOCALE", "en", {
            path: "/",
            maxAge: 60 * 60 * 24 * 365,
            sameSite: "lax",
        });
        return response;
    }

    // Indonesia IP -> Indonesian version at /
    if (isEnPath) {
        // Explicitly visited /en
        const response = NextResponse.next();
        response.cookies.set("NEXT_LOCALE", "en", {
            path: "/",
            maxAge: 60 * 60 * 24 * 365,
            sameSite: "lax",
        });
        return response;
    }

    const response = NextResponse.next();
    response.cookies.set("NEXT_LOCALE", "id", {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
    });
    return response;
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
