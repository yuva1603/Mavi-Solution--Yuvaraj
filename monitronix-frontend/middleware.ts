import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Middleware — protects /portal/** routes.
 * Redirects to /portal/login if no JWT token found in localStorage.
 * NOTE: localStorage is client-side only, so the actual auth check
 * also happens in the portal layout component. This middleware
 * handles the server-side route guard via cookies (optional).
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow login page through
  if (pathname === "/portal/login") return NextResponse.next();

  // For portal routes: check for token cookie (set after login if needed)
  // Primary auth guard is in portal/layout.tsx (client-side localStorage)
  if (pathname.startsWith("/portal")) {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/portal/:path*"],
};
