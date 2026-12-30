import { NextResponse, type NextRequest } from "next/server";

// Legacy organizer URLs no longer accept credentials or expose records.
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/admin/login") return NextResponse.next();
  return NextResponse.redirect(new URL("/admin/login", request.url));
}
export const config = { matcher: ["/admin/:path*"] };
