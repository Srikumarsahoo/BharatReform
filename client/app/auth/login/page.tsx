"use client"

import { useState } from "react"
import { Eye, EyeOff, Chrome, Apple, Loader2 } from "lucide-react"
import AuthImage from "@/components/AuthImage"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { signIn } from "next-auth/react"

export default function LoginPage() {

  // ── All state at the top (React rules) ──────────────────────
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  // ── Login Handler ────────────────────────────────────────────
  const handleLogin = async () => {
    setError("")

    // Basic frontend validation
    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }

    setLoading(true)

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || "Login failed")
        setLoading(false)
        return
      }

      // ── Save token to cookie ──────────────────────────────
      document.cookie = `token=${data.token}; path=/; max-age=2592000` // 30 days

      // ── Save user info to localStorage ────────────────────
      // This is what profile page, navbar, and feed will all use
      localStorage.setItem("token", data.token)
      localStorage.setItem("username", data.user.username)
      localStorage.setItem("userId", data.user._id)
      localStorage.setItem("user", JSON.stringify(data.user))

      // ── Redirect to feed ──────────────────────────────────
      window.location.href = "/feed"

    } catch (err) {
      setError("Something went wrong. Please try again.")
      setLoading(false)
    }
  }

  // ── Handle Enter key press ───────────────────────────────────
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleLogin()
  }

  // ════════════════════════════════════════════════════════════
  return (
    <>
      <AuthImage />

      <div className="w-full md:w-1/2 px-12 py-16 flex flex-col justify-center">

        <h2 className="text-3xl font-bold mb-2">
          Welcome Back to BharatReform
        </h2>
        <p className="text-gray-500 mb-8">
          Continue building responsible cities.
        </p>

        <div className="space-y-5 mt-6" onKeyDown={handleKeyDown}>

          {/* ── Email ── */}
          <div>
            <label className="text-sm font-medium">Email</label>
            <Input
              type="email"
              placeholder="Enter your email"
              className="mt-1"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
          </div>

          {/* ── Password ── */}
          <div>
            <label className="text-sm font-medium">Password</label>
            <div className="relative mt-1">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="pr-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black transition"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* ── Remember & Forgot ── */}
          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
              <input type="checkbox" className="accent-green-600" />
              Remember me
            </label>
            <Link href="#" className="text-green-600 hover:underline">
              Forgot password?
            </Link>
          </div>

          {/* ── Error Message ── */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* ── Login Button ── */}
          <Button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 h-11 text-base font-medium transition-all"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader2 size={18} className="animate-spin" />
                Logging in...
              </span>
            ) : (
              "Login – Continue Reforming"
            )}
          </Button>

          {/* ── Divider ── */}
          <div className="flex items-center gap-4 text-gray-400 text-sm">
            <div className="flex-1 border-t border-gray-200" />
            Or
            <div className="flex-1 border-t border-gray-200" />
          </div>

          {/* ── Google ── */}
          {/* ── Google ── */}
          <Button
            variant="outline"
            onClick={async () => {
              setError("")
              setLoading(true)
              try {
                // This tells NextAuth where to go after success
                await signIn("google", {
                  callbackUrl: "/feed",
                })
                // No need for redirect: false — let NextAuth handle it
              } catch (err) {
                setError("Google sign-in failed. Please try again.")
                setLoading(false)
              }
            }}
            className="w-full flex items-center justify-center gap-2 hover:bg-gray-50 transition"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Sign in with Google
          </Button>

          {/* ── Apple ── */}
          <Button className="w-full bg-black text-white hover:bg-gray-900 transition flex items-center justify-center gap-2">
            <Apple size={18} />
            Sign in with Apple
          </Button>

          {/* ── Facebook ── */}
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white transition flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.4V12h2.4V9.8c0-2.4 1.4-3.8 3.6-3.8 1 0 2 .2 2 .2v2.2h-1.2c-1.2 0-1.6.8-1.6 1.5V12h2.7l-.4 2.9h-2.3v7A10 10 0 0022 12z" />
            </svg>
            Sign in with Facebook
          </Button>

          {/* ── Bottom Link ── */}
          <p className="text-sm text-gray-500 text-center mt-4">
            New to BharatReform?{" "}
            <Link href="/auth/signup" className="text-green-600 font-medium hover:underline">
              Create an account
            </Link>
          </p>

        </div>
      </div>
    </>
  )
}