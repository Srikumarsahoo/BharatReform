export default function PopularArticles() {
  return (
    <section className="py-20 bg-gray-100 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-semibold mb-12">
          Popular Civic Articles
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* LEFT BIG CARD */}
          <div className="md:col-span-2 bg-white rounded-xl overflow-hidden shadow">
            <img
              src="/Hero1.jpg"
              className="w-full h-[400px] object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold">
                The Urgency of Zebra Crossing Discipline in Urban India
              </h3>
              <p className="text-gray-600 mt-3">
                Understanding how pedestrian safety reflects the civic
                maturity of a nation.
              </p>
            </div>
          </div>

          {/* RIGHT STACKED */}
          <div className="flex flex-col gap-6">

            <div className="bg-white rounded-xl overflow-hidden shadow flex">
              <img
                src="/Hero2.jpg"
                className="w-40 h-32 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold">
                  Modern Waste Systems That Actually Work
                </h4>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow flex">
              <img
                src="/Hero1.jpg"
                className="w-40 h-32 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold">
                  Road Signage Reform Blueprint
                </h4>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow flex">
              <img
                src="/Hero3.jpg"
                className="w-40 h-32 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold">
                  Traffic Culture Transformation
                </h4>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
