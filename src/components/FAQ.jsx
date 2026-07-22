import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "What programs do you offer?",
    answer:
      "We provide enterprise learning programs across technology, leadership, data, AI, operations, and more.",
  },
  {
    question: "Are the courses customized?",
    answer:
      "Yes. Every learning journey can be tailored to your organization's objectives.",
  },
  {
    question: "How are the sessions delivered?",
    answer:
      "Programs are available online, offline, or in hybrid mode.",
  },
  {
    question: "Do learners receive certificates?",
    answer:
      "Yes, participants receive certificates upon successful completion.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(null);

  return (
    <section id="faqs" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Frequently Asked Questions
          </h2>
        </div>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border rounded-xl mb-4 overflow-hidden"
          >
            <button
              onClick={() =>
                setActive(active === index ? null : index)
              }
              className="w-full flex justify-between items-center p-5 text-left font-semibold"
            >
              {faq.question}

              {active === index ? (
                <ChevronUp />
              ) : (
                <ChevronDown />
              )}
            </button>

            {active === index && (
              <div className="px-5 pb-5 text-gray-600">
                {faq.answer}
              </div>
            )}
          </div>
        ))}

      </div>
    </section>
  );
}