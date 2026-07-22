import {
  Laptop,
  Briefcase,
  Rocket,
  Users,
} from "lucide-react";

const audience = [
  {
    icon: <Laptop size={26} />,
    title: "Tech Professionals",
    description:
      "Enhance expertise, embrace technology, and drive innovation.",
  },
  {
    icon: <Briefcase size={26} />,
    title: "Non-Tech Professionals",
    description:
      "Adapt digitally and collaborate effectively in modern workplaces.",
  },
  {
    icon: <Rocket size={26} />,
    title: "Emerging Professionals",
    description:
      "Develop practical skills for rapid career growth.",
  },
  {
    icon: <Users size={26} />,
    title: "Senior Professionals",
    description:
      "Strengthen leadership and strategic decision-making.",
  },
];

export default function WhoShouldJoin() {
  return (
    <section
      id="who-should-join"
      className="py-24 bg-blue-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold uppercase">
            Who Should Join?
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Strategic Skill Enhancement
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Image */}
          <div className="flex justify-center">
            <img
              src="/advisor.png"
              alt="Advisor"
              className="max-w-md w-full"
            />
          </div>

          {/* Right Cards */}
          <div className="space-y-6">
            {audience.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition flex gap-5"
              >
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  {item.icon}
                </div>

                <div>
                  <h3 className="text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-gray-600">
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