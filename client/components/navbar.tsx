"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* Logo Left */}
        <Link href="/" className="text-2xl font-bold text-white">
          BharatReform
        </Link>

        {/* Navigation Right */}
        <div className="flex items-center gap-8">
          <nav className="hidden md:flex gap-6 text-white text-sm font-medium">
            <Link href="#">Articles</Link>
            <Link href="#">Report Issues</Link>
            <Link href="#">Projects</Link>
          </nav>

          <Link href="/auth/login">
            <Button
              variant="outline"
              className="border-white text-black bg-white hover:bg-gray-200"
            >
              Login
            </Button>
          </Link>

          <Link href="/auth/signup">
            <Button className="bg-green-500 hover:bg-green-600">
              Sign Up
            </Button>
          </Link>
        </div>

      </div>
    </header>
  )
}
