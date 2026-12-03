import { NextResponse, type NextRequest } from "next/server";
import { localeCookie, preferredLocale } from "@/i18n/locales";

export function proxy(request: NextRequest) {
  const locale = preferredLocale(request.headers.get("accept-language"), request.cookies.get(localeCookie)?.value);
  const target = request.nextUrl.clone();
  target.pathname = `/${locale}${target.pathname === "/" ? "" : target.pathname}`;
  const response = NextResponse.redirect(target);
  response.headers.set("Vary", "Accept-Language, Cookie");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = { matcher: ["/", "/privacy", "/richiesta"] };
