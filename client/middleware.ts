import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getToken } from "next-auth/jwt"

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // ── Never block these paths ──────────────────────────────────
  const alwaysPublic = [
    "/auth/login",
    "/auth/signup",
    "/api/auth",          // ALL NextAuth internal routes
    "/_next",
    "/favicon.ico",
    "/public",
  ]

  const isPublic = alwaysPublic.some((path) =>
    pathname.startsWith(path)
  )

  if (isPublic) return NextResponse.next()

  // ── Check NextAuth session token (works for Google login) ────
  const nextAuthToken = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  })

  // ── Also check manual login cookie ───────────────────────────
  const manualToken = request.cookies.get("token")?.value

  const isAuthenticated = !!nextAuthToken || !!manualToken

  // ── Not authenticated → redirect to login ────────────────────
  if (!isAuthenticated) {
    const loginUrl = new URL("/auth/login", request.url)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|public|api/auth).*)",
  ],
}