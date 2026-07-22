import { Search, ClipboardList, GraduationCap } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: <Search size={28} />,
    title: "Skill Gap Analysis",
    description:
      "Assess team skill gaps and developmental needs.",
  },
  {
    number: "2",
    icon: <ClipboardList size={28} />,
    title: "Customized Training Plan",
    description:
      "Create a tailored roadmap aligned with organizational goals.",
  },
  {
    number: "3",
    icon: <GraduationCap size={28} />,
    title: "Flexible Program Delivery",
    description:
      "Deliver adaptable programs aligned with industry requirements.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-blue-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold uppercase">
            Our Solutions
          </p>

          <h2 className="text-4xl font-bold">
            How We Deliver Results That Matter?
          </h2>

          <p className="text-gray-600 mt-4">
            A Structured Three-Step Approach to Skill Development
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition p-8 text-center"
            >
              <div className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                {step.number}
              </div>

              <div className="mt-6 text-blue-600 flex justify-center">
                {step.icon}
              </div>

              <h3 className="mt-5 text-xl font-semibold">
                {step.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {step.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}