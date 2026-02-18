"use client"

import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Footer() {
  return (
    <footer className="bg-[#0D1B2A] text-white mt-20">

      {/* Top Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">BharatReform</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            A civic-tech movement dedicated to reforming urban discipline,
            improving infrastructure, and building responsible communities
            across India.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link href="#">Articles</Link></li>
            <li><Link href="#">Report Issues</Link></li>
            <li><Link href="#">Projects</Link></li>
            <li><Link href="#">About Us</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-semibold mb-4">Civic Topics</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Traffic Discipline</li>
            <li>Waste Management</li>
            <li>Urban Planning</li>
            <li>Heritage Conservation</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold mb-4">Subscribe to Newsletter</h3>
          <p className="text-gray-400 text-sm mb-4">
            Get civic insights and reform updates delivered directly to your inbox.
          </p>

          <div className="flex gap-2">
            <Input
              placeholder="Enter your email"
              className="bg-white text-black"
            />
            <Button className="bg-green-500 hover:bg-green-600">
              Subscribe
            </Button>
          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">

          <p>© 2026 BharatReform. All rights reserved.</p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms</Link>
            <Link href="#">Contact</Link>
          </div>

        </div>
      </div>

    </footer>
  )
}
