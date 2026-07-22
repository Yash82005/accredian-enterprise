const testimonials = [
  {
    company: "ADP",
    review:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication and expertise.",
  },
  {
    company: "Bayer",
    review:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met.",
  },
  {
    company: "Reliance",
    review:
      "Choosing Accredian for learning and development was one of the best decisions. Their programs delivered immense value.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-blue-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <p className="text-blue-600 font-semibold uppercase">
            Testimonials from Our Partners
          </p>

          <h2 className="text-4xl font-bold mt-3">
            What Our Clients Are Saying
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {testimonials.map((item) => (
            <div
              key={item.company}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition p-8"
            >
              <h3 className="text-2xl font-bold text-blue-600">
                {item.company}
              </h3>

              <p className="mt-6 text-gray-600 leading-7">
                "{item.review}"
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}