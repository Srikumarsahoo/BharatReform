export default function Projects() {
  return (
    <section className="py-20 bg-gray-100 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-semibold mb-12">
          Discover Civic Reform Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {["Plant.jpg","project2.jpg","project3.jpg"].map((img, i) => (
            <div
              key={i}
              className="relative h-[400px] rounded-xl overflow-hidden"
            >
              <img src={`/${img}`} className="w-full h-full object-cover" />

              <div className="absolute inset-0 bg-black/50 flex items-end p-6">
                <div>
                  <h3 className="text-white text-xl font-semibold">
                    Civic Reform Initiative {i + 1}
                  </h3>
                  <button className="mt-3 text-sm bg-white text-black px-4 py-2 rounded">
                    Learn More →
                  </button>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}
