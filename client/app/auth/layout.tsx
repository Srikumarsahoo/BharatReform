

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#0D1B2A] flex items-center justify-center p-6">

      <div className="w-full max-w-6xl bg-white rounded-3xl overflow-hidden shadow-2xl flex">

        {children}

      </div>

    </div>
  )
}

