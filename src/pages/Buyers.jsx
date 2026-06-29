import {
  BadgeDollarSign,
  Handshake,
  BriefcaseBusiness,
} from "lucide-react";

function Buyers() {
  const buyerServices = [
    {
      title: "Expert Consultation",
      description:
        "Get professional market insights and personalized property advice before making a decision.",
      icon: <BriefcaseBusiness size={34} />,
    },
    {
      title: "Mortgage Guidance",
      description:
        "We help you understand financing options, loan approvals, and payment structures.",
      icon: <BadgeDollarSign size={34} />,
    },
    {
      title: "Negotiation Support",
      description:
        "Our team negotiates the best possible deal to protect your investment.",
      icon: <Handshake size={34} />,
    },
  ];

  return (
    <section
      id="buyers"
      className="px-8 md:px-16 py-24 bg-[#0c0c0c] relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-500/5 blur-[120px] rounded-full"></div>

      <p className="uppercase tracking-[0.4em] text-yellow-500 text-sm relative z-10">
        Buyer Services
      </p>

      <h2 className="text-4xl md:text-6xl font-bold mt-4 relative z-10">
        We Help Buyers Make
        <span className="block text-yellow-500">Smart Decisions</span>
      </h2>

      <p className="mt-6 max-w-3xl text-gray-400 text-lg relative z-10">
        We guide buyers through property selection, financing,
        legal paperwork, and negotiations.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-14 relative z-10">
        {buyerServices.map((service, index) => (
          <div
            key={index}
            className="group bg-zinc-900/80 backdrop-blur-xl p-8 rounded-3xl border border-yellow-500/10 hover:border-yellow-500/30 hover:-translate-y-3 hover:shadow-2xl hover:shadow-yellow-500/10 transition duration-500"
          >
            <div className="text-yellow-500 mb-6 group-hover:scale-110 transition">
              {service.icon}
            </div>

            <h3 className="text-2xl font-semibold">
              {service.title}
            </h3>

            <p className="text-gray-400 mt-4 leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Buyers;