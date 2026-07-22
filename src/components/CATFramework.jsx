import { Target, BookOpen, Trophy } from "lucide-react";

const framework = [
  {
    icon: <Target size={30} />,
    title: "Skill Gap Analysis",
    description:
      "Assess team skill gaps and developmental needs.",
  },
  {
    icon: <BookOpen size={30} />,
    title: "Customized Training Plan",
    description:
      "Create a roadmap aligned with business objectives.",
  },
  {
    icon: <Trophy size={30} />,
    title: "Flexible Program Delivery",
    description:
      "Deliver adaptable learning experiences for your workforce.",
  },
];

export default function CATFramework() {
  return (
    <section
      id="cat"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <p className="text-blue-600 font-semibold uppercase">
            The CAT Framework
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Our Proven Approach to Learning Excellence
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {framework.map((item) => (
            <div
              key={item.title}
              className="bg-blue-50 rounded-2xl p-8 text-center hover:shadow-lg transition"
            >
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto">
                {item.icon}
              </div>

              <h3 className="mt-6 text-xl font-semibold">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}