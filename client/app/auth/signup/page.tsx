"use client"

import { useState } from "react"
import { Eye, EyeOff, Chrome, Apple, Loader2, CheckCircle2 } from "lucide-react"
import AuthImage from "@/components/AuthImage"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { signIn } from "next-auth/react"

export default function SignupPage() {

  // ── All state at the top ─────────────────────────────────────
  const [name, setName]               = useState("")
  const [email, setEmail]             = useState("")
  const [password, setPassword]       = useState("")
  const [city, setCity]               = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError]             = useState("")
  const [loading, setLoading]         = useState(false)
  const [success, setSuccess]         = useState(false)

  // ── Password strength checker ────────────────────────────────
  const getPasswordStrength = () => {
    if (password.length === 0) return null
    if (password.length < 6)  return { label: "Too short", color: "bg-red-400",    width: "w-1/4" }
    if (password.length < 8)  return { label: "Weak",      color: "bg-orange-400", width: "w-2/4" }
    if (password.length < 12) return { label: "Good",      color: "bg-yellow-400", width: "w-3/4" }
    return                           { label: "Strong",    color: "bg-green-500",  width: "w-full" }
  }
  const strength = getPasswordStrength()

  // ── Signup Handler ───────────────────────────────────────────
  const handleSignup = async () => {
    setError("")

    // Frontend validation
    if (!name || !email || !password) {
      setError("Name, email and password are required")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address")
      return
    }

    setLoading(true)

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, city }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || "Registration failed")
        setLoading(false)
        return
      }

      // ── Save token to cookie ──────────────────────────────
      document.cookie = `token=${data.token}; path=/; max-age=2592000` // 30 days

      // ── Save user info to localStorage ────────────────────
      localStorage.setItem("token",    data.token)
      localStorage.setItem("username", data.user.username)
      localStorage.setItem("userId",   data.user._id)
      localStorage.setItem("user",     JSON.stringify(data.user))

      // ── Brief success flash then redirect ─────────────────
      setSuccess(true)
      setTimeout(() => {
        window.location.href = "/feed"
      }, 1200)

    } catch (err) {
      setError("Something went wrong. Please try again.")
      setLoading(false)
    }
  }

  // ── Handle Enter key ─────────────────────────────────────────
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSignup()
  }

  // ════════════════════════════════════════════════════════════
  return (
    <>
      <AuthImage />

      <div className="w-full md:w-1/2 px-12 py-16 flex flex-col justify-center">

        <h2 className="text-3xl font-bold mb-2">
          Create Your Civic Account
        </h2>
        <p className="text-gray-500 mb-8">
          Join the movement for responsible cities.
        </p>

        {/* ── Success Banner ── */}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-lg flex items-center gap-2 mb-4">
            <CheckCircle2 size={18} />
            Account created! Redirecting to your feed...
          </div>
        )}

        <div className="space-y-5 mt-2" onKeyDown={handleKeyDown}>

          {/* ── Full Name ── */}
          <div>
            <label className="text-sm font-medium">Full Name</label>
            <Input
              placeholder="Enter your full name"
              className="mt-1"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
            />
            {/* Username preview */}
            {name.length > 0 && (
              <p className="text-xs text-gray-400 mt-1">
                Your profile will be at:{" "}
                <span className="text-green-600 font-medium">
                  bharatreform.com/{name.toLowerCase().replace(/\s+/g, "")}
                </span>
              </p>
            )}
          </div>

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

          {/* ── City (Optional) ── */}
          <div>
            <label className="text-sm font-medium">
              City{" "}
              <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <Input
              placeholder="e.g. Bhubaneswar, Delhi, Mumbai"
              className="mt-1"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              disabled={loading}
            />
          </div>

          {/* ── Password ── */}
          <div>
            <label className="text-sm font-medium">Password</label>
            <div className="relative mt-1">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Create your password"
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

            {/* ── Password Strength Bar ── */}
            {strength && (
              <div className="mt-2">
                <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-300 ${strength.color} ${strength.width}`} />
                </div>
                <p className={`text-xs mt-1 ${
                  strength.label === "Strong" ? "text-green-600" :
                  strength.label === "Good"   ? "text-yellow-600" :
                  strength.label === "Weak"   ? "text-orange-500" : "text-red-500"
                }`}>
                  {strength.label}
                </p>
              </div>
            )}
          </div>

          {/* ── Error Message ── */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* ── Terms notice ── */}
          <p className="text-xs text-gray-400">
            By creating an account, you agree to our{" "}
            <span className="text-green-600 cursor-pointer hover:underline">Terms</span>{" "}
            and{" "}
            <span className="text-green-600 cursor-pointer hover:underline">Privacy Policy</span>.
          </p>

          {/* ── Signup Button ── */}
          <Button
            onClick={handleSignup}
            disabled={loading || success}
            className="w-full bg-green-600 hover:bg-green-700 h-11 text-base font-medium transition-all duration-200 hover:scale-[1.01]"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader2 size={18} className="animate-spin" />
                Creating account...
              </span>
            ) : (
              "Create Account"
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
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
  Sign in with Google
</Button>

          {/* ── Apple ── */}
          <Button className="w-full bg-black text-white hover:bg-gray-900 transition flex items-center justify-center gap-2">
            <Apple size={18} />
            Sign up with Apple
          </Button>

          {/* ── Facebook ── */}
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white transition flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.4V12h2.4V9.8c0-2.4 1.4-3.8 3.6-3.8 1 0 2 .2 2 .2v2.2h-1.2c-1.2 0-1.6.8-1.6 1.5V12h2.7l-.4 2.9h-2.3v7A10 10 0 0022 12z" />
            </svg>
            Sign up with Facebook
          </Button>

          {/* ── Bottom Link ── */}
          <p className="text-sm text-gray-500 text-center mt-4">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-green-600 font-medium hover:underline">
              Login
            </Link>
          </p>

        </div>
      </div>
    </>
  )
}