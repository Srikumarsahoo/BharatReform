"use client"

import { useState } from "react"

export default function CreateBlog() {

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [category, setCategory] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleSubmit = async () => {

    try {
      const token = document.cookie
        .split("; ")
        .find(row => row.startsWith("token="))
        ?.split("=")[1]

      const res = await fetch("http://localhost:5000/api/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title, content, category })
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message)
        return
      }

      setSuccess("Blog created successfully!")
      setTitle("")
      setContent("")
      setCategory("")

    } catch (err) {
      setError("Something went wrong")
    }
  }

  return (
    <div className="max-w-3xl mx-auto py-16 px-6">

      <h1 className="text-3xl font-semibold mb-8">
        Create Civic Blog
      </h1>

      <div className="space-y-6">

        <input
          placeholder="Blog Title"
          className="w-full border p-3 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Category"
          className="w-full border p-3 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <textarea
          placeholder="Write your blog content..."
          className="w-full border p-3 rounded h-48"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="bg-[#2ECC71] text-white px-6 py-3 rounded"
        >
          Publish
        </button>

        {error && (
          <p className="text-red-500">{error}</p>
        )}

        {success && (
          <p className="text-green-600">{success}</p>
        )}

      </div>

    </div>
  )
}
