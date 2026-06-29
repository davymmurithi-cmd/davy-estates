import { useState } from "react";

function Hero({ setFilters, stats = {} }) {
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");

  const heroStats = [
    {
      label: "Properties Sold",
      value: stats.propertiesSold ?? 0,
    },
    {
      label: "Active Listings",
      value: stats.activeListings ?? 0,
    },
    {
      label: "Client Satisfaction",
      value: stats.clientSatisfaction ?? "0%",
    },
    {
      label: "Support",
      value: stats.support ?? "24/7",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"
        alt="Luxury House"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/70"></div>

      {/* Glow effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-yellow-600/10 blur-[120px] rounded-full"></div>

      <div className="relative z-10 px-6 md:px-16 w-full">
        <div className="max-w-5xl">
          <p className="uppercase tracking-[0.4em] text-yellow-500 mb-6">
            Premium Real Estate
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
            Find Your
            <span className="block text-yellow-500">Dream Home</span>
          </h1>

          <p className="mt-8 text-gray-300 text-lg md:text-xl max-w-3xl">
            Discover luxury villas, modern apartments, beachfront homes and
            premium investment opportunities across Kenya.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">
            <button
              onClick={() =>
                document.querySelector("#properties")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="px-8 py-4 rounded-full bg-gradient-to-r from-yellow-700 to-yellow-500 text-black font-bold hover:scale-105 transition"
            >
              Explore Properties
            </button>

            <button
              onClick={() =>
                document.querySelector("#contact")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="px-8 py-4 rounded-full border border-white hover:bg-white hover:text-black transition"
            >
              Contact Agent
            </button>
          </div>

          {/* Search */}
          <div className="mt-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 grid md:grid-cols-4 gap-4">
            <input
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="bg-black/40 p-4 rounded-xl outline-none"
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="bg-black/40 p-4 rounded-xl outline-none"
            >
              <option value="">Property Type</option>
              <option value="Villa">Villa</option>
              <option value="Apartment">Apartment</option>
              <option value="Penthouse">Penthouse</option>
              <option value="Mansion">Mansion</option>
              <option value="Bungalow">Bungalow</option>
            </select>

            <input
              placeholder="Budget (KSh)"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="bg-black/40 p-4 rounded-xl outline-none"
            />

            <button
              onClick={() => {
                setFilters({ location, type, budget });

                document.querySelector("#properties")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="bg-yellow-500 text-black font-bold rounded-xl px-6 py-4 hover:bg-yellow-400 transition"
            >
              Search
            </button>
          </div>
        </div>

        {/* Dynamic Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/10"
            >
              <h3 className="text-3xl font-bold text-yellow-500">
                {stat.value}
              </h3>
              <p className="text-gray-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;