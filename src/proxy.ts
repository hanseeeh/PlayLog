import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const signedIn = Boolean(getSessionCookie(request));
  const inside = pathname === "/home" || pathname.startsWith("/home/");
  if (inside && !signedIn) return NextResponse.redirect(new URL("/login", request.url));
  if (!inside && signedIn) return NextResponse.redirect(new URL(`/home${search}`, request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/", "/library", "/home/:path*"] };
