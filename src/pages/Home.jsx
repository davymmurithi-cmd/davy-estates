import { useState } from "react";
import Hero from "../components/Hero";
import Buyers from "./Buyers";
import Properties from "./Properties";
import News from "./News";
import Contact from "./Contact";

function Home() {
  const [filters, setFilters] = useState({
    location: "",
    type: "",
    budget: "",
  });

  return (
    <main className="bg-[#070707] text-white">
      {/* Hero Section */}
      <Hero setFilters={setFilters} />

      {/* Buyers Section */}
      <Buyers />

      {/* Properties Section */}
      <Properties filters={filters} />

      {/* News Section */}
      <News />

      {/* Contact Section */}
      <Contact />
    </main>
  );
}

export default Home;