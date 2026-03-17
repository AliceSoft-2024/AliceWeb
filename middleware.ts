import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const res = NextResponse.next();

  // Security headers
  res.headers.set(
    "Content-Security-Policy",
    "default-src 'self' https:; script-src 'self' https://plausible.io 'unsafe-inline'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline' https:;",
  );
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload",
  );

  return res;
}

export const config = {
  matcher: "/(.*)",
};
