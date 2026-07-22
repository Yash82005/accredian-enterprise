import { motion } from "framer-motion";

const stats = [
  {
    number: "10K+",
    description: "Professionals trained for exceptional career success",
  },
  {
    number: "200+",
    description: "Sessions delivered with unmatched learning excellence",
  },
  {
    number: "5K+",
    description: "Active learners engaged in dynamic courses",
  },
];

export default function Stats() {
  return (
    <section
      id="stats"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <p className="text-blue-600 font-semibold uppercase tracking-wide">
            Our Track Record
          </p>

          <h2 className="text-4xl font-bold mt-3">
            The Numbers Behind Our Success
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          {stats.map((item) => (
            <motion.div
            key={item.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl shadow-sm hover:shadow-lg transition p-10 text-center"
            >
              <h3 className="text-5xl font-bold text-blue-600">
                {item.number}
              </h3>

              <p className="text-gray-600 mt-5 leading-7">
                {item.description}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}