import { NextResponse, type NextRequest } from "next/server";
import { isLocale, localeCookie } from "@/i18n/locales";

export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const locale = searchParams.get("locale");
  if (!isLocale(locale)) return new Response(null, { status: 400 });
  const path = searchParams.get("path") ?? "";
  const allowed = /^(?:\/privacy|\/richiesta)?(?:\?[^#]*)?(?:#.*)?$/;
  const target = new URL(`/${locale}${allowed.test(path) ? path : ""}`, request.url);
  const response = NextResponse.redirect(target, 303);
  response.cookies.set(localeCookie, locale, {
    path: "/", sameSite: "lax", httpOnly: true, secure: target.protocol === "https:", maxAge: 31536000,
  });
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Robots-Tag", "noindex");
  return response;
}
