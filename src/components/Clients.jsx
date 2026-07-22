const clients = [
  {
    name: "Reliance",
    logo: "/clients/reliance.png",
  },
  {
    name: "Bayer",
    logo: "/clients/bayer.png",
  },
  {
    name: "ADP",
    logo: "/clients/adp.png",
  },
  {
    name: "HCL",
    logo: "/clients/hcl.png",
  },
  {
    name: "IBM",
    logo: "/clients/ibm.jpg",
  },
  {
    name: "CRIF",
    logo: "/clients/crif.jpg",
  },
];
export default function Clients() {
  return (
    <section id="clients" className="py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <p className="text-blue-600 font-semibold uppercase">
            Our Proven Partnerships
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Successful Collaborations With the Industry's Best
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-14">
          {clients.map((client) => (
            <div
              key={client.name}
              className="bg-white rounded-xl shadow-sm h-28 flex items-center justify-center hover:shadow-lg transition"
            >
              <img
              src={client.logo}
              alt={client.name}
              className="h-10 object-contain mx-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}