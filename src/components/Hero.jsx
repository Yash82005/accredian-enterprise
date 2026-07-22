import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const highlights = [
    "Tailored Solutions",
    "Industry Insights",
    "Expert Guidance",
  ];

  return (
    <section
      id="home"
      className="bg-gradient-to-r from-blue-50 to-white py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col-reverse lg:flex-row items-center gap-12">

        {/* Left Content */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          >

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Next-Gen Expertise
            <br />
            for Your
            <span className="text-blue-600"> Enterprise</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Cultivate high-performance teams through expert learning.
          </p>

          <div className="mt-8 space-y-4">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3 justify-center lg:justify-start">
                <CheckCircle className="text-green-500" size={22} />
                <span className="text-gray-700 font-medium">{item}</span>
              </div>
            ))}
          </div>

          <button
          className="mt-10 bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:bg-blue-700 hover:scale-105 hover:shadow-xl transition-all duration-300"
          >
            Enquire Now
          </button>

        </motion.div>

        {/* Right Image */}
        <motion.div
           className="flex-1 flex justify-center"
           initial={{ opacity: 0, x: 60 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.7 }}
           viewport={{ once: true }}
        >

          <div className="bg-blue-100 rounded-3xl p-6 shadow-xl">

            <img
              src="hero/hero.png"
              alt="Enterprise"
              className="max-w-md w-full"
            />

          </div>

        </motion.div>

      </div>
    </section>
  );
}   