import {
  Lightbulb,
  Brain,
  Users,
  Database,
  Cog,
  Building2,
  Landmark,
} from "lucide-react";

const domains = [
  {
    title: "Product & Innovation Hub",
    icon: <Lightbulb size={34} />,
  },
  {
    title: "Gen-AI Mastery",
    icon: <Brain size={34} />,
  },
  {
    title: "Leadership Elevation",
    icon: <Users size={34} />,
  },
  {
    title: "Tech & Data Insights",
    icon: <Database size={34} />,
  },
  {
    title: "Operations Excellence",
    icon: <Cog size={34} />,
  },
  {
    title: "Digital Enterprise",
    icon: <Building2 size={34} />,
  },
  {
    title: "Fintech Innovation Lab",
    icon: <Landmark size={34} />,
  },
];

export default function DomainExpertise() {
  return (
    <section
      id="domain-expertise"
      className="py-24 bg-blue-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <p className="text-blue-600 font-semibold uppercase">
            Our Solutions
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Our Domain Expertise
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Specialized Programs Designed to Fuel Innovation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {domains.map((domain) => (
            <div
              key={domain.title}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300 text-center"
            >

              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto text-blue-600">
                {domain.icon}
              </div>

              <h3 className="text-xl font-semibold mt-6">
                {domain.title}
              </h3>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}