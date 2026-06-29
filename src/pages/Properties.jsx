import { useState } from "react";

function Properties({ filters = {} }) {
  const [selectedProperty, setSelectedProperty] = useState(null);

  const properties = [
    {
      title: "Luxury Villa",
      location: "Karen, Nairobi",
      type: "Villa",
      price: "KSh 58,000,000",
      priceValue: 58,
      beds: 5,
      baths: 4,
      description:
        "A luxurious villa in Karen featuring spacious living spaces, landscaped gardens, a swimming pool, and premium security.",
      image:
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Modern Apartment",
      location: "Westlands, Nairobi",
      type: "Apartment",
      price: "KSh 28,500,000",
      priceValue: 28.5,
      beds: 3,
      baths: 2,
      description:
        "Modern city apartment with skyline views, smart home systems, and easy access to malls and offices.",
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Executive Mansion",
      location: "Runda, Nairobi",
      type: "Mansion",
      price: "KSh 125,000,000",
      priceValue: 125,
      beds: 7,
      baths: 6,
      description:
        "Ultra-luxury mansion with private gym, cinema room, large compound, and executive finishes.",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Beach House",
      location: "Diani, Mombasa",
      type: "Villa",
      price: "KSh 72,000,000",
      priceValue: 72,
      beds: 4,
      baths: 3,
      description:
        "Beachfront home with ocean views, private beach access, and luxury resort-style living.",
      image:
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Penthouse Suite",
      location: "Kilimani, Nairobi",
      type: "Penthouse",
      price: "KSh 45,000,000",
      priceValue: 45,
      beds: 4,
      baths: 3,
      description:
        "Premium penthouse with rooftop lounge, luxury interiors, and panoramic city views.",
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const filteredProperties = properties.filter((property) => {
    const locationMatch =
      !filters.location ||
      property.location
        .toLowerCase()
        .includes(filters.location.toLowerCase());

    const typeMatch =
      !filters.type || property.type === filters.type;

    const budgetMatch =
      !filters.budget ||
      property.priceValue <= Number(filters.budget);

    return locationMatch && typeMatch && budgetMatch;
  });

  return (
    <>
      <section id="properties" className="px-8 md:px-16 py-24 bg-[#070707]">
        <p className="uppercase tracking-[0.4em] text-yellow-500">
          Properties
        </p>

        <h2 className="text-4xl md:text-6xl font-bold mt-4">
          Featured
          <span className="block text-yellow-500">Luxury Listings</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {filteredProperties.map((property, index) => (
            <div
              key={index}
              className="group bg-zinc-900 rounded-3xl overflow-hidden border border-yellow-500/10 hover:border-yellow-500/30 hover:shadow-2xl hover:shadow-yellow-500/10 transition duration-500"
            >
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold">{property.title}</h3>
                <p className="text-gray-400 mt-2">{property.location}</p>

                <div className="flex gap-4 mt-4 text-sm text-gray-400">
                  <span>{property.beds} Beds</span>
                  <span>{property.baths} Baths</span>
                </div>

                <p className="text-yellow-500 mt-4 text-xl font-bold">
                  {property.price}
                </p>

                <button
                  onClick={() => setSelectedProperty(property)}
                  className="mt-6 w-full py-3 rounded-full bg-gradient-to-r from-yellow-700 to-yellow-500 text-black font-semibold hover:scale-[1.02] transition"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6">
          <div className="bg-zinc-900 w-full max-w-4xl rounded-3xl overflow-hidden border border-yellow-500/20 shadow-2xl">
            <div className="relative">
              <img
                src={selectedProperty.image}
                alt={selectedProperty.title}
                className="w-full h-96 object-cover"
              />

              <button
                onClick={() => setSelectedProperty(null)}
                className="absolute top-4 right-4 bg-black/60 w-10 h-10 rounded-full text-white text-xl"
              >
                ✕
              </button>
            </div>

            <div className="p-8">
              <h2 className="text-4xl font-bold">
                {selectedProperty.title}
              </h2>

              <p className="text-gray-400 mt-2">
                {selectedProperty.location}
              </p>

              <div className="flex gap-6 mt-6 text-gray-300">
                <span>{selectedProperty.type}</span>
                <span>{selectedProperty.beds} Beds</span>
                <span>{selectedProperty.baths} Baths</span>
              </div>

              <p className="text-yellow-500 text-3xl font-bold mt-6">
                {selectedProperty.price}
              </p>

              <p className="text-gray-300 mt-6 leading-relaxed">
                {selectedProperty.description}
              </p>

              <div className="flex gap-4 mt-8">
                <a
                  href="#contact"
                  onClick={() => setSelectedProperty(null)}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-yellow-700 to-yellow-500 text-black font-bold"
                >
                  Contact Agent
                </a>

                <button
                  onClick={() => setSelectedProperty(null)}
                  className="px-8 py-4 rounded-full border border-white/20"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Properties;