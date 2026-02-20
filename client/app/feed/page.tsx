"use client"

import { useState, useEffect } from "react"
import {
    Menu,
    Home,
    Bookmark,
    User,
    BarChart2,
    Bell,
    PenSquare,
    Search
} from "lucide-react"
import Link from "next/link"
import {
    Settings,
    HelpCircle,
    LogOut
} from "lucide-react"
import { useSession } from "next-auth/react"
import { signOut } from "next-auth/react"

export default function FeedPage() {

    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [activeTab, setActiveTab] = useState("forYou")
    const [blogs, setBlogs] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [profileOpen, setProfileOpen] = useState(false)
    const { data: session } = useSession()
    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/blogs")
                const data = await res.json()
                setBlogs(data)
                setLoading(false)
            } catch (error) {
                console.error(error)
                setLoading(false)
            }
        }

        fetchBlogs()
    }, [])
    useEffect(() => {
        const handleClickOutside = (event: any) => {
            if (!event.target.closest(".profile-wrapper")) {
                setProfileOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)

        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])



    useEffect(() => {
        if (session?.backendToken) {
            localStorage.setItem("token", session.backendToken)
            localStorage.setItem("username", session.user.username || "")
            localStorage.setItem("userId", session.user.userId || "")
            localStorage.setItem("user", JSON.stringify(session.user))

            // Also set cookie so middleware can read it
            document.cookie = `token=${session.backendToken}; path=/; max-age=2592000`
        }
    }, [session])


    return (
        <div className="min-h-screen bg-white font-poppins">

            {/* ================= TOP NAVBAR ================= */}
            <div className="sticky top-0 z-50 bg-white border-b h-16 flex items-center px-6 justify-between">

                {/* LEFT */}
                <div className="flex items-center gap-6">

                    <button
                        onClick={() => {
                            if (window.innerWidth < 768) {
                                setMobileOpen(true)
                            } else {
                                setSidebarOpen(!sidebarOpen)
                            }
                        }}
                    >
                        <Menu size={22} />
                    </button>

                    <h1 className="text-2xl font-semibold text-[#0D1B2A]">
                        BharatReform
                    </h1>

                    <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-full w-72">
                        <Search size={16} className="text-gray-500 mr-2" />
                        <input
                            placeholder="Search civic topics..."
                            className="bg-transparent outline-none text-sm w-full"
                        />
                    </div>
                </div>

                {/* RIGHT */}
                <div className="flex items-center gap-6">
                    <Link href="/create">
                        <div className="flex items-center gap-2 cursor-pointer hover:text-[#2ECC71] transition">
                            <PenSquare size={18} />
                            <span className="hidden md:block text-sm">Write</span>
                        </div>
                    </Link>

                    <Bell size={20} className="cursor-pointer" />

                    <div className="relative profile-wrapper">

                        <div
                            onClick={() => setProfileOpen(!profileOpen)}
                            className="w-8 h-8 bg-[#0D1B2A] text-white rounded-full flex items-center justify-center text-sm font-medium cursor-pointer"
                        >
                            S
                        </div>
                        {profileOpen && (
                            <div className="absolute right-0 mt-3 w-72 bg-white shadow-2xl border rounded-xl z-50 animate-fadeIn">

                                {/* Profile Header */}
                                <div className="p-4 border-b flex items-center gap-3">
                                    <div className="w-10 h-10 bg-[#0D1B2A] text-white rounded-full flex items-center justify-center">
                                        S
                                    </div>
                                    <div>
                                        <p className="font-medium">Srikumar Sahoo</p>
                                        <Link
                                            href="/profile/username"
                                            className="text-sm text-gray-500 hover:underline"
                                        >
                                            View profile
                                        </Link>
                                    </div>
                                </div>

                                {/* Menu Items */}
                                <div className="p-3 space-y-2 text-sm">

                                    <div className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded cursor-pointer">
                                        <Settings size={16} />
                                        Settings
                                    </div>

                                    <div className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded cursor-pointer">
                                        <HelpCircle size={16} />
                                        Help
                                    </div>

                                </div>

                                {/* Sign Out */}
                                <div className="border-t p-3">
                                    <button
                                        onClick={async () => {
                                            try {
                                                // 1. Clear localStorage
                                                localStorage.removeItem("token")
                                                localStorage.removeItem("username")
                                                localStorage.removeItem("userId")
                                                localStorage.removeItem("user")

                                                // 2. Clear the auth cookie
                                                document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC; SameSite=Lax"

                                                // 3. NextAuth sign out — handles Google session + redirects
                                                await signOut({
                                                    callbackUrl: "/auth/login",
                                                    redirect: true
                                                })
                                            } catch (err) {
                                                // Fallback if NextAuth fails
                                                window.location.href = "/auth/login"
                                            }
                                        }}
                                        className="flex items-center gap-3 text-red-500 text-sm hover:text-red-600"
                                    >
                                        <LogOut size={16} />
                                        Sign out
                                    </button>
                                </div>

                            </div>
                        )}

                    </div>
                </div>
            </div>

            {/* ================= MAIN LAYOUT ================= */}
            {/* ================= MOBILE DRAWER ================= */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 flex">

                    {/* Overlay */}
                    <div
                        className="fixed inset-0 bg-black/40"
                        onClick={() => setMobileOpen(false)}
                    />

                    {/* Drawer */}
                    <div className="relative w-64 bg-white h-full p-6 z-50">

                        <nav className="space-y-6 text-gray-700 mt-8">

                            <div className="flex items-center gap-3">
                                <Home size={18} /> Home
                            </div>

                            <div className="flex items-center gap-3">
                                <Bookmark size={18} /> Library
                            </div>

                            <div className="flex items-center gap-3">
                                <User size={18} /> Profile
                            </div>

                            <div className="flex items-center gap-3">
                                <BarChart2 size={18} /> Stats
                            </div>

                        </nav>

                    </div>

                </div>
            )}

            <div className="flex max-w-7xl mx-auto">

                {/* ===== LEFT SIDEBAR ===== */}
                {sidebarOpen && (
                    <div className="hidden md:block w-64 border-r px-6 py-8">

                        <nav className="space-y-6 text-gray-700">

                            <div className="flex items-center gap-3 cursor-pointer">
                                <Home size={18} /> Home
                            </div>

                            <div className="flex items-center gap-3 cursor-pointer">
                                <Bookmark size={18} /> Library
                            </div>

                            <div className="flex items-center gap-3 cursor-pointer">
                                <User size={18} /> Profile
                            </div>

                            <div className="flex items-center gap-3 cursor-pointer">
                                <BarChart2 size={18} /> Stats
                            </div>

                            <div className="pt-10">
                                <p className="text-sm font-semibold mb-3">
                                    Following
                                </p>
                                <p className="text-sm text-gray-500">
                                    Find civic leaders to follow.
                                </p>
                                <p className="text-sm text-[#2ECC71] mt-2 cursor-pointer">
                                    See suggestions
                                </p>
                            </div>

                        </nav>
                    </div>
                )}

                {/* ===== CENTER CONTENT ===== */}

                <div className="flex-1 px-8 py-8 max-w-3xl">
                    <div className="flex gap-6 border-b mb-8">

                        <button
                            onClick={() => setActiveTab("forYou")}
                            className={`pb-3 text-sm ${activeTab === "forYou"
                                ? "border-b-2 border-black font-medium"
                                : "text-gray-500"
                                }`}
                        >
                            For You
                        </button>

                        <button
                            onClick={() => setActiveTab("featured")}
                            className={`pb-3 text-sm ${activeTab === "featured"
                                ? "border-b-2 border-black font-medium"
                                : "text-gray-500"
                                }`}
                        >
                            Featured
                        </button>

                    </div>

                    {loading ? (
                        <p>Loading blogs...</p>
                    ) : (
                        blogs.map((blog) => (
                            <div
                                key={blog._id}
                                className="border-b pb-8 mb-8 flex justify-between"
                            >
                                <div className="pr-6">

                                    <p className="text-sm text-gray-500">
                                        {blog.category} · {new Date(blog.createdAt).toDateString()}
                                    </p>

                                    <h2 className="text-2xl font-semibold mt-2 leading-snug">
                                        {blog.title}
                                    </h2>

                                    <p className="text-gray-600 mt-2">
                                        {blog.content.slice(0, 120)}...
                                    </p>

                                    <div className="text-sm text-gray-500 mt-3">
                                        5 min read
                                    </div>

                                </div>

                                <div className="w-32 h-24 bg-gray-200 rounded-lg" />
                            </div>
                        ))
                    )}


                </div>

                {/* ===== RIGHT SIDEBAR ===== */}
                <div className="hidden lg:block w-80 px-6 py-8 border-l">

                    <div className="mb-10">
                        <h3 className="font-semibold mb-4">Civic Picks</h3>

                        {[1, 2, 3].map((item) => (
                            <div key={item} className="mb-4 text-sm">
                                <p className="font-medium">
                                    Smart Zoning for Traffic Reform
                                </p>
                                <p className="text-gray-500">
                                    Feb {item + 2}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mb-10">
                        <h3 className="font-semibold mb-4">
                            Recommended Topics
                        </h3>

                        <div className="flex flex-wrap gap-2">
                            {["Civic Sense", "Infrastructure", "Waste Management", "Urban Planning", "Policy Reform"].map((topic) => (
                                <span
                                    key={topic}
                                    className="px-3 py-1 bg-gray-100 text-sm rounded-full"
                                >
                                    {topic}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">
                            Who to follow
                        </h3>

                        {[1, 2, 3].map((item) => (
                            <div key={item} className="flex justify-between items-center mb-4">

                                <div>
                                    <p className="text-sm font-medium">
                                        Civic Researcher {item}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        Urban Policy Analyst
                                    </p>
                                </div>

                                <button className="border px-3 py-1 rounded-full text-sm hover:bg-gray-100">
                                    Follow
                                </button>

                            </div>
                        ))}
                    </div>

                </div>

            </div>

        </div>
    )
}
