import LeadForm from "./LeadForm";
export default function CTA() {
  return (
    <section className="py-24 bg-blue-600 text-white">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-bold">
          Want to Learn More About Our Training Solutions?
        </h2>

        <p className="mt-6 text-xl">
          Get Expert Guidance for Your Team's Success!
        </p>

       <div className="mt-10 flex justify-center gap-4 flex-wrap">

       <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold shadow-md hover:scale-105 hover:shadow-xl transition-all duration-300">
         Contact Us
       </button>

       <button className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-600 hover:scale-105 transition-all duration-300">
        Enquire Now
       </button>

       </div>

       <div className="mt-12 max-w-xl mx-auto">
      <LeadForm />
      </div>

      </div>
    </section>
  );
}