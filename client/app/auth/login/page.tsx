"use client"

import { useState } from "react"
import { Eye, EyeOff, Chrome, Apple } from "lucide-react"
import AuthImage from "@/components/AuthImage"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message)
        return
      }

      // Save token
      document.cookie = `token=${data.token}; path=/`

      // Redirect
      window.location.href = "/feed"

    } catch (err) {
      setError("Something went wrong")
    }
  }


  // ✅ FIXED: Hook inside component
  const [showPassword, setShowPassword] = useState(false)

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

        <div className="space-y-6 mt-6">

          {/* Email */}
          <div>
            <label className="text-sm font-medium">Email</label>
            <Input
              placeholder="Enter your email"
              className="mt-1"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </div>

          {/* Password with Eye Toggle */}
          <div>
            <label className="text-sm font-medium">Password</label>

            <div className="relative mt-1">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="pr-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

          {/* Remember & Forgot */}
          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" className="accent-green-600" />
              Remember me
            </label>
            <Link
              href="#"
              className="text-green-600 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {/* Main Button */}
          <Button
            onClick={handleLogin}
            className="w-full bg-green-600 hover:bg-green-700 h-11"
          >
            Login – Continue Reforming
          </Button>
          {error && (
            <p className="text-red-500 text-sm text-center">
              {error}
            </p>
          )}
          {/* Divider */}
          <div className="flex items-center gap-4 text-gray-400 text-sm my-2">
            <div className="flex-1 border-t border-gray-200"></div>
            Or
            <div className="flex-1 border-t border-gray-200"></div>
          </div>

          {/* Google */}
          <Button
            variant="outline"
            className="w-full flex items-center justify-center gap-2 hover:bg-gray-50 transition"
          >
            <Chrome size={18} />
            Sign in with Google
          </Button>

          {/* Apple */}
          <Button
            className="w-full bg-black text-white hover:bg-gray-900 transition flex items-center justify-center gap-2"
          >
            <Apple size={18} />
            Sign in with Apple
          </Button>

          {/* Facebook */}
          <Button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white transition flex items-center justify-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4"
            >
              <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.4V12h2.4V9.8c0-2.4 1.4-3.8 3.6-3.8 1 0 2 .2 2 .2v2.2h-1.2c-1.2 0-1.6.8-1.6 1.5V12h2.7l-.4 2.9h-2.3v7A10 10 0 0022 12z" />
            </svg>
            Sign in with Facebook
          </Button>

          {/* Bottom Link */}
          <p className="text-sm text-gray-500 text-center mt-6">
            New to BharatReform?{" "}
            <Link
              href="/auth/signup"
              className="text-green-600 font-medium hover:underline"
            >
              Create an account
            </Link>
          </p>

        </div>
      </div>
    </>
  )
}
