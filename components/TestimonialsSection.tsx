export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Testimonials
        </h2>

        <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8">
          <span className="bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent">
            Words that
            <br />
            keep us
            <br />
            inspired
          </span>
        </h3>

        <p className="text-base md:text-lg text-gray-600 max-w-2xl mb-12">
          Every project we take on leaves a story behind. These are the voices of the brands and creators who trusted Creative Mitras to shape their vision — words that remind us why we love what we do.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-white rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-900 to-purple-900"></div>
                <div>
                  <h4 className="font-bold text-gray-900">Client Name</h4>
                  <p className="text-sm text-gray-600">Company</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "Working with Creative Mitras transformed our digital presence. Their innovative approach and attention to detail exceeded our expectations."
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
