import {
  Target,
  Briefcase,
  Users,
  GraduationCap,
  Award,
} from "lucide-react";

const features = [
  {
    icon: <Target size={28} />,
    title: "Customized Learning Paths",
    description:
      "Training programs tailored to your organization's goals.",
  },
  {
    icon: <Briefcase size={28} />,
    title: "Industry-Focused Curriculum",
    description:
      "Designed with practical skills for real business challenges.",
  },
  {
    icon: <Users size={28} />,
    title: "Expert Mentors",
    description:
      "Learn from experienced professionals and industry leaders.",
  },
  {
    icon: <GraduationCap size={28} />,
    title: "Hands-on Learning",
    description:
      "Interactive sessions, projects, and case studies.",
  },
  {
    icon: <Award size={28} />,
    title: "Measurable Outcomes",
    description:
      "Track progress with analytics and performance insights.",
  },
];

export default function AccredianEdge() {
  return (
    <section
      id="accredian-edge"
      className="py-20 bg-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold uppercase">
            The Accredian Edge
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Key Aspects of Our Strategic Training
          </h2>
        </div>

        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-6 top-0 bottom-0 w-1 bg-blue-200 hidden md:block"></div>

          <div className="space-y-10">

            {features.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-6"
              >

                <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center relative z-10">
                  {item.icon}
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 shadow-sm flex-1 hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-gray-600">
                    {item.description}
                  </p>
                </div>

              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}