import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import type { NextAuthOptions } from "next-auth"

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId:     process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {

    // ── Called right after Google returns user data ────────────
    async signIn({ user }) {
      try {
        console.log("Google signIn called for:", user.email)

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/auth/google`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name:   user.name,
              email:  user.email,
              avatar: user.image,
            }),
          }
        )

        if (!res.ok) {
          const errData = await res.json()
          console.error("Backend Google auth failed:", errData)
          return false   // ← this causes redirect to /auth/login
        }

        const data = await res.json()
        console.log("Backend returned user:", data.user.username)

        // Attach backend data to user object for jwt() callback
        user.backendToken = data.token
        user.username     = data.user.username
        user.userId       = data.user._id

        return true

      } catch (error) {
        console.error("signIn callback network error:", error)
        // ── If backend is unreachable, still allow login ───────
        // Remove this return false and use true so user isn't
        // stuck if backend has a momentary issue
        return false
      }
    },

    // ── Runs when JWT is created ──────────────────────────────
    async jwt({ token, user }) {
      if (user) {
        token.backendToken = user.backendToken
        token.username     = user.username
        token.userId       = user.userId
        token.email        = user.email
        token.name         = user.name
        token.picture      = user.image
      }
      return token
    },

    // ── Runs whenever session is accessed ─────────────────────
    async session({ session, token }) {
      session.backendToken        = token.backendToken as string
      session.user.username       = token.username    as string
      session.user.userId         = token.userId      as string
      return session
    },
  },

  // ── Force redirect to /feed after successful login ───────────
  pages: {
    signIn:  "/auth/login",
    error:   "/auth/login",
  },
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }