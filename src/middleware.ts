import { NextResponse, type NextRequest } from "next/server";

const LOCALE_COOKIE = "NEXT_LOCALE";
const ONE_YEAR = 60 * 60 * 24 * 365;

function nextWithLocale(request: NextRequest, activeLocale: "id" | "en", persistCookie?: "id" | "en") {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-locale", activeLocale);

    const response = NextResponse.next({
        request: { headers: requestHeaders },
    });

    if (persistCookie) {
        response.cookies.set(LOCALE_COOKIE, persistCookie, {
            path: "/",
            maxAge: ONE_YEAR,
            sameSite: "lax",
        });
    }

    return response;
}

function redirectToEn(request: NextRequest, persistCookie?: "en") {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/en";
    const response = NextResponse.redirect(redirectUrl);

    if (persistCookie) {
        response.cookies.set(LOCALE_COOKIE, persistCookie, {
            path: "/",
            maxAge: ONE_YEAR,
            sameSite: "lax",
        });
    }

    return response;
}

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

    const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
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
            return redirectToEn(request);
        }
        return nextWithLocale(request, isEnPath ? "en" : "id");
    }

    if (cookieLocale === "id") {
        // Explicit visit to /en updates preference
        if (isEnPath) {
            return nextWithLocale(request, "en", "en");
        }
        return nextWithLocale(request, "id");
    }

    // 3. First-time visitor (no cookie yet) -> check country origin
    const isOverseas = country.toUpperCase() !== "ID";

    if (isOverseas) {
        if (!isEnPath && pathname === "/") {
            return redirectToEn(request, "en");
        }
        return nextWithLocale(request, isEnPath ? "en" : "id", "en");
    }

    // Indonesia IP -> Indonesian version at /
    if (isEnPath) {
        return nextWithLocale(request, "en", "en");
    }

    return nextWithLocale(request, "id", "id");
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
