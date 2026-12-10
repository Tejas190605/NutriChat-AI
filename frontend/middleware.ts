import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const authRoutes = ["/login", "/register", "/forgot-password"];

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const token = request.cookies.get("access_token")?.value;
  const isDemoQuery = searchParams.get("demo") === "1";

  // Admin routes strictly require an authenticated token (role verified client & API side)
  if (pathname.startsWith("/admin") && !token) {
    const url = new URL("/login", request.url);
    url.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(url);
  }

  // If visitor arrives with ?demo=1, ensure demo cookie is set smoothly
  if (isDemoQuery) {
    const res = NextResponse.next();
    res.cookies.set("nutrichat_demo_mode", "1", { path: "/", maxAge: 86400, sameSite: "lax" });
    return res;
  }

  // Only redirect away from /login if a real backend token exists
  if (authRoutes.some((route) => pathname.startsWith(route)) && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/dashboard/:path*",
    "/scan/:path*",
    "/diary/:path*",
    "/meals/:path*",
    "/foods/:path*",
    "/meal-lab/:path*",
    "/analytics/:path*",
    "/compare/:path*",
    "/progress/:path*",
    "/planner/:path*",
    "/coach/:path*",
    "/goals/:path*",
    "/profile/:path*",
    "/settings/:path*",
    "/login",
    "/register",
  ],
};
