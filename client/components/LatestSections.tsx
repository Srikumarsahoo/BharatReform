export default function LatestSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-semibold mb-12">
          Latest Civic Insights
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {[1,2,3,4,5,6].map((item) => (
            <div key={item} className="bg-white rounded-xl shadow overflow-hidden">
              <img
                src={`/city${item}.jpg`}
                className="h-56 w-full object-cover"
              />
              <div className="p-5">
                <h4 className="font-semibold">
                  Smart Urban Planning Model {item}
                </h4>
                <p className="text-sm text-gray-500 mt-2">
                  Thursday, Jan 8 2026
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}
