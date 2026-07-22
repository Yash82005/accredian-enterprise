const courses = [
  {
    title: "Program Specific",
    description: "Certificate, Executive, Post Graduate Certificate",
    image: "/images/program.png",
  },
  {
    title: "Industry Specific",
    description: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    image: "/images/industry.png",
  },
  {
    title: "Topic Specific",
    description: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    image: "/images/topic.png",
  },
  {
    title: "Level Specific",
    description: "Senior Leadership, Mid-Career Professionals, Freshers",
    image: "/images/level.png",
  },
];

export default function CourseSegmentation() {
  return (
    <section id="courses" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <p className="text-blue-600 font-semibold uppercase">
            Tailored Course Segmentation
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Explore Custom-fit Courses Designed to Address Every Professional Focus
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-16">
          {courses.map((course) => (
            <div
              key={course.title}
              className="rounded-2xl overflow-hidden shadow hover:shadow-xl transition"
            >
              <div className="h-52 w-full">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-semibold text-blue-600">
                  {course.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-7">
                  {course.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}