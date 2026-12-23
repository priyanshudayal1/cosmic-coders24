import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

export function proxy(request) {
  const token = request.cookies.get("admin_token")?.value;
  // An expired or old-secret cookie counts as logged out, otherwise the panel
  // loads and every list looks empty because the API answers 401.
  const loggedIn = !!token && !!verifyToken(token);
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/auth") {
      if (loggedIn) {
        return NextResponse.redirect(new URL("/admin", request.url));
      }
      return NextResponse.next();
    }

    if (!loggedIn) {
      const response = NextResponse.redirect(
        new URL("/admin/auth", request.url),
      );
      response.cookies.delete("admin_token");
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
