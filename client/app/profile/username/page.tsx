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
    Search,
    MoreHorizontal,
    BookOpen,
    FileText
} from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
    Settings,
    HelpCircle,
    LogOut
} from "lucide-react"
import { signOut } from "next-auth/react"


// ─── Types ────────────────────────────────────────────────────────────────────
interface Blog {
    _id: string
    title: string
    content: string
    category: string
    createdAt: string
    pinned?: boolean
    coverImage?: string;
}

interface ProfileUser {
    name: string
    username: string
    bio: string
    avatar?: string
    coverImage?: string
    isCurrentUser?: boolean
}

// ─── Mock Lists (replace with API later) ──────────────────────────────────────
const mockLists = [
    { id: 1, title: "Civic Reform", count: 3, color: "bg-orange-200" },
    { id: 2, title: "Urban Planning", count: 5, color: "bg-blue-200" },
    { id: 3, title: "Policy Insights", count: 2, color: "bg-green-200" },
]

export default function ProfilePage() {

    const params = useParams()
    const username = params?.username as string

    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [activeTab, setActiveTab] = useState("home")
    const [blogs, setBlogs] = useState<Blog[]>([])
    const [loading, setLoading] = useState(true)
    const [profileOpen, setProfileOpen] = useState(false)
    const [pinnedId, setPinnedId] = useState<string | null>(null)
    const [openMenuId, setOpenMenuId] = useState<string | null>(null)

    // ── Mock profile (replace with real API call) ──────────────────────────────
    const profile: ProfileUser = {
        name: "Srikumar Sahoo",
        username: username || "srikumar",
        bio: "Civic Journalist & Reform Advocate specializing in Urban Planning, Infrastructure, Cleanliness, and Policy Reform. Crafting articles to inform and inspire a better Bharat.",
        isCurrentUser: true,
    }

    // ── Fetch blogs by user ────────────────────────────────────────────────────
    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await fetch(`http://localhost:5000/api/blogs?author=${username}`)
                const data = await res.json()
                setBlogs(Array.isArray(data) ? data : [])
                setLoading(false)
            } catch (error) {
                console.error(error)
                setLoading(false)
            }
        }
        fetchBlogs()
    }, [username])

    // ── Close dropdowns on outside click ──────────────────────────────────────
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement
            if (!target.closest(".profile-wrapper")) setProfileOpen(false)
            if (!target.closest(".post-menu-wrapper")) setOpenMenuId(null)
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    // ── Helpers ────────────────────────────────────────────────────────────────
    const initials = profile.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()

    const readTime = (content: string) =>
        `${Math.max(1, Math.ceil(content.split(" ").length / 200))} min read`

    // ── Pinned blog (first one or chosen) ─────────────────────────────────────
    const pinnedBlog = blogs.find((b) => b._id === pinnedId) ?? blogs[0]
    const otherBlogs = blogs.filter((b) => b._id !== pinnedBlog?._id)

    // ══════════════════════════════════════════════════════════════════════════
    return (
        <div className="min-h-screen bg-white font-sans">

            {/* ═══════════════════ TOP NAVBAR ═══════════════════ */}
            <div className="sticky top-0 z-50 bg-white border-b h-16 flex items-center px-6 justify-between">

                {/* LEFT */}
                <div className="flex items-center gap-6">
                    <button
                        onClick={() => {
                            if (window.innerWidth < 768) setMobileOpen(true)
                            else setSidebarOpen(!sidebarOpen)
                        }}
                    >
                        <Menu size={22} />
                    </button>

                    <Link href="/feed">
                        <h1 className="text-2xl font-semibold text-[#0D1B2A] cursor-pointer">
                            BharatReform
                        </h1>
                    </Link>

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

                    {/* Profile Dropdown */}
                    <div className="relative profile-wrapper">
                        <div
                            onClick={() => setProfileOpen(!profileOpen)}
                            className="w-8 h-8 bg-[#0D1B2A] text-white rounded-full flex items-center justify-center text-sm font-medium cursor-pointer"
                        >
                            {initials}
                        </div>

                        {profileOpen && (
                            <div className="absolute right-0 mt-3 w-72 bg-white shadow-2xl border rounded-xl z-50">
                                <div className="p-4 border-b flex items-center gap-3">
                                    <div className="w-10 h-10 bg-[#0D1B2A] text-white rounded-full flex items-center justify-center font-medium">
                                        {initials}
                                    </div>
                                    <div>
                                        <p className="font-medium">{profile.name}</p>
                                        <Link
                                            href="/profile/username"
                                            className="text-sm text-gray-500 hover:underline"
                                        >
                                            View profile
                                        </Link>
                                    </div>
                                </div>

                                <div className="p-3 space-y-1 text-sm">
                                    <div className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded cursor-pointer">
                                        <Settings size={16} /> Settings
                                    </div>
                                    <div className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded cursor-pointer">
                                        <HelpCircle size={16} /> Help
                                    </div>
                                </div>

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

            {/* ═══════════════════ MOBILE DRAWER ═══════════════════ */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 flex">
                    <div className="fixed inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
                    <div className="relative w-64 bg-white h-full p-6 z-50">
                        <nav className="space-y-6 text-gray-700 mt-8">
                            <Link href="/feed" className="flex items-center gap-3"><Home size={18} /> Home</Link>
                            <div className="flex items-center gap-3"><Bookmark size={18} /> Library</div>
                            <Link href={`/profile/${profile.username}`} className="flex items-center gap-3"><User size={18} /> Profile</Link>
                            <div className="flex items-center gap-3"><BarChart2 size={18} /> Stats</div>
                        </nav>
                    </div>
                </div>
            )}

            {/* ═══════════════════ MAIN LAYOUT ═══════════════════ */}
            <div className="flex max-w-7xl mx-auto">

                {/* ── LEFT SIDEBAR ── */}
                {sidebarOpen && (
                    <div className="hidden md:block w-64 border-r px-6 py-8 shrink-0">
                        <nav className="space-y-6 text-gray-700">
                            <Link href="/feed" className="flex items-center gap-3 cursor-pointer hover:text-black transition">
                                <Home size={18} /> Home
                            </Link>
                            <div className="flex items-center gap-3 cursor-pointer hover:text-black transition">
                                <Bookmark size={18} /> Library
                            </div>
                            <Link href={`/profile/${profile.username}`} className="flex items-center gap-3 cursor-pointer font-medium text-black">
                                <User size={18} /> Profile
                            </Link>
                            <div className="flex items-center gap-3 cursor-pointer hover:text-black transition">
                                <FileText size={18} /> Stories
                            </div>
                            <div className="flex items-center gap-3 cursor-pointer hover:text-black transition">
                                <BarChart2 size={18} /> Stats
                            </div>

                            <div className="pt-8">
                                <p className="text-sm font-semibold mb-3">Following</p>
                                <p className="text-sm text-gray-500">Find civic leaders to follow.</p>
                                <p className="text-sm text-[#2ECC71] mt-2 cursor-pointer">See suggestions</p>
                            </div>
                        </nav>
                    </div>
                )}

                {/* ── CENTER CONTENT ── */}
                <div className="flex-1 min-w-0">

                    {/* ── COVER BANNER ── */}
                    <div className="w-full h-44 bg-gradient-to-r from-[#0D1B2A] via-[#1a3a5c] to-[#2ECC71] relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center opacity-10">
                            <span className="text-white text-8xl font-black tracking-widest">BHARAT</span>
                        </div>
                        {/* Decorative pattern */}
                        <div className="absolute bottom-4 left-8 text-white/60 text-xs tracking-widest uppercase">
                            Reform · Rebuild · Revive
                        </div>
                    </div>

                    {/* ── PROFILE HEADER ── */}
                    <div className="px-8 pt-6 pb-0 border-b">
                        <div className="flex justify-between items-start mb-4">
                            <h2 className="text-3xl font-bold text-[#0D1B2A] leading-tight max-w-lg">
                                {profile.name}
                            </h2>
                            {profile.isCurrentUser && (
                                <button className="text-sm text-[#2ECC71] border border-[#2ECC71] px-4 py-1.5 rounded-full hover:bg-[#2ECC71] hover:text-white transition">
                                    Edit profile
                                </button>
                            )}
                        </div>

                        {/* ── TABS ── */}
                        <div className="flex gap-8">
                            {["home", "lists", "about"].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`pb-3 text-sm capitalize transition ${activeTab === tab
                                        ? "border-b-2 border-black font-medium"
                                        : "text-gray-500 hover:text-black"
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* ── TAB CONTENT ── */}
                    <div className="px-8 py-8 max-w-3xl">

                        {/* ════ HOME TAB ════ */}
                        {activeTab === "home" && (
                            <>
                                {loading ? (
                                    <div className="space-y-8">
                                        {[1, 2, 3].map((i) => (
                                            <div key={i} className="animate-pulse flex justify-between gap-6 pb-8 border-b">
                                                <div className="flex-1 space-y-3">
                                                    <div className="h-3 bg-gray-200 rounded w-1/4" />
                                                    <div className="h-5 bg-gray-200 rounded w-3/4" />
                                                    <div className="h-3 bg-gray-200 rounded w-full" />
                                                    <div className="h-3 bg-gray-200 rounded w-1/3" />
                                                </div>
                                                <div className="w-28 h-20 bg-gray-200 rounded-lg shrink-0" />
                                            </div>
                                        ))}
                                    </div>
                                ) : blogs.length === 0 ? (
                                    <div className="text-center py-20 text-gray-400">
                                        <BookOpen size={40} className="mx-auto mb-4 opacity-40" />
                                        <p className="text-lg font-medium">No stories yet</p>
                                        <p className="text-sm mt-1">Start writing to share your ideas.</p>
                                        <Link href="/create">
                                            <button className="mt-6 px-5 py-2 bg-[#0D1B2A] text-white text-sm rounded-full hover:bg-[#1a3a5c] transition">
                                                Write your first story
                                            </button>
                                        </Link>
                                    </div>
                                ) : (
                                    <>
                                        {/* ── Pinned Post ── */}
                                        {pinnedBlog && (
                                            <div className="mb-6">
                                                <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                                                    <span>📌</span>
                                                    <span className="uppercase tracking-widest font-medium">Pinned</span>
                                                </div>
                                                <ArticleCard
                                                    blog={pinnedBlog}
                                                    readTime={readTime(pinnedBlog.content)}
                                                    openMenuId={openMenuId}
                                                    setOpenMenuId={setOpenMenuId}
                                                    onPin={() => setPinnedId(pinnedBlog._id)}
                                                />
                                            </div>
                                        )}

                                        {/* ── Other Posts ── */}
                                        {otherBlogs.map((blog) => (
                                            <ArticleCard
                                                key={blog._id}
                                                blog={blog}
                                                readTime={readTime(blog.content)}
                                                openMenuId={openMenuId}
                                                setOpenMenuId={setOpenMenuId}
                                                onPin={() => setPinnedId(blog._id)}
                                            />
                                        ))}
                                    </>
                                )}
                            </>
                        )}

                        {/* ════ LISTS TAB ════ */}
                        {activeTab === "lists" && (
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg mb-6">Your Lists</h3>
                                {mockLists.map((list) => (
                                    <div key={list.id} className="flex items-center gap-4 border rounded-xl p-4 hover:shadow-sm transition cursor-pointer">
                                        <div className={`w-16 h-12 ${list.color} rounded-lg`} />
                                        <div>
                                            <p className="font-medium">{list.title}</p>
                                            <p className="text-sm text-gray-500">{list.count} stories</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* ════ ABOUT TAB ════ */}
                        {activeTab === "about" && (
                            <div className="max-w-lg">
                                <h3 className="font-semibold text-lg mb-4">About</h3>
                                <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
                                {profile.isCurrentUser && (
                                    <button className="mt-6 text-sm text-[#2ECC71] border border-[#2ECC71] px-4 py-2 rounded-full hover:bg-[#2ECC71] hover:text-white transition">
                                        Edit bio
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* ── RIGHT SIDEBAR ── */}
                <div className="hidden lg:block w-80 shrink-0 px-6 py-8 border-l">

                    {/* Profile Card */}
                    <div className="mb-8">
                        <div className="w-16 h-16 bg-[#0D1B2A] text-white rounded-full flex items-center justify-center text-xl font-bold mb-3">
                            {initials}
                        </div>
                        <p className="font-semibold text-lg">{profile.name}</p>
                        <p className="text-sm text-gray-500 mt-1 leading-relaxed">{profile.bio}</p>

                        {profile.isCurrentUser && (
                            <button className="mt-3 text-sm text-[#2ECC71] hover:underline">
                                Edit profile
                            </button>
                        )}
                    </div>

                    {/* Lists */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-semibold">Lists</h3>
                            <button className="text-sm text-gray-500 hover:text-black">View All</button>
                        </div>
                        <div className="space-y-3">
                            {mockLists.map((list) => (
                                <div key={list.id} className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition">
                                    <div className={`w-12 h-9 ${list.color} rounded-md shrink-0`} />
                                    <div>
                                        <p className="text-sm font-medium">{list.title}</p>
                                        <p className="text-xs text-gray-500">{list.count} stories</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Footer Links */}
                    <div className="text-xs text-gray-400 flex flex-wrap gap-2">
                        {["Help", "Status", "About", "Careers", "Blog", "Privacy", "Terms"].map((link) => (
                            <span key={link} className="cursor-pointer hover:text-gray-600">{link}</span>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}


// ═════════════════════════════════════════════════════════════════════════════
// ── Reusable Article Card Component ──────────────────────────────────────────
// ═════════════════════════════════════════════════════════════════════════════
function ArticleCard({
    blog,
    readTime,
    openMenuId,
    setOpenMenuId,
    onPin,
}: {
    blog: Blog
    readTime: string
    openMenuId: string | null
    setOpenMenuId: (id: string | null) => void
    onPin: () => void
}) {
    return (
        <div className="border-b pb-8 mb-8 flex justify-between gap-6">
            <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500 mb-1">
                    {blog.category} · {new Date(blog.createdAt).toDateString()}
                </p>

                <Link href={`/blog/${blog._id}`}>
                    <h2 className="text-xl font-bold leading-snug hover:underline cursor-pointer text-[#0D1B2A]">
                        {blog.title}
                    </h2>
                </Link>

                <p className="text-gray-500 mt-2 text-sm leading-relaxed line-clamp-2">
                    {blog.content.slice(0, 140)}...
                </p>

                {/* ── Card Footer ── */}
                <div className="flex items-center gap-4 mt-3">
                    <span className="text-xs text-gray-400">{readTime}</span>

                    <button className="text-gray-400 hover:text-black transition">
                        <Bookmark size={16} />
                    </button>

                    {/* ── 3-dot Menu ── */}
                    <div className="relative post-menu-wrapper ml-auto">
                        <button
                            onClick={() => setOpenMenuId(openMenuId === blog._id ? null : blog._id)}
                            className="text-gray-400 hover:text-black transition"
                        >
                            <MoreHorizontal size={18} />
                        </button>

                        {openMenuId === blog._id && (
                            <div className="absolute right-0 mt-2 w-44 bg-white border rounded-xl shadow-xl z-10 text-sm overflow-hidden">
                                <button
                                    onClick={onPin}
                                    className="w-full text-left px-4 py-2.5 hover:bg-gray-50"
                                >
                                    Pin story
                                </button>
                                <Link href={`/edit/${blog._id}`}>
                                    <button className="w-full text-left px-4 py-2.5 hover:bg-gray-50">
                                        Edit story
                                    </button>
                                </Link>
                                <button className="w-full text-left px-4 py-2.5 text-red-500 hover:bg-red-50">
                                    Delete story
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Thumbnail */}
            <div className="w-28 h-20 bg-gray-200 rounded-lg shrink-0 overflow-hidden">
                {blog.coverImage && (
                    <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
                )}
            </div>
        </div>
    )
}