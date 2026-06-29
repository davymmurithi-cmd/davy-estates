function Contact() {
  return (
    <section id="contact" className="px-8 md:px-16 py-24 bg-black">
      <p className="uppercase tracking-[0.4em] text-yellow-500">
        Contact
      </p>

      <h2 className="text-4xl md:text-6xl font-bold mt-4">
        Let’s Find Your
        <span className="block text-yellow-500">Dream Home</span>
      </h2>

      <p className="mt-6 text-gray-400 max-w-3xl">
        Whether you're buying, selling, or investing in premium real estate,
        our consultants are ready to guide you every step of the way.
      </p>

      <div className="grid lg:grid-cols-2 gap-12 mt-16">
        {/* Left */}
        <div className="space-y-6">
          <div className="bg-zinc-900 p-6 rounded-2xl border border-yellow-500/10">
            <h3 className="text-xl font-bold">Office</h3>
            <p className="text-gray-400 mt-2">Westlands, Nairobi, Kenya</p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl border border-yellow-500/10">
            <h3 className="text-xl font-bold">Phone</h3>
            <p className="text-gray-400 mt-2">+254 705 700 871</p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl border border-yellow-500/10">
            <h3 className="text-xl font-bold">Email</h3>
            <p className="text-gray-400 mt-2">info@davyestates.com</p>
          </div>

          <a
            href="https://wa.me/254705700871"
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-4 px-8 py-4 rounded-full bg-green-500 text-black font-bold hover:scale-105 transition"
          >
            Chat on WhatsApp
          </a>
        </div>

        {/* Right */}
        <div className="bg-zinc-900 p-8 rounded-3xl border border-yellow-500/10">
          <input
            placeholder="Full Name"
            className="w-full p-4 rounded-lg bg-black mb-4 outline-none"
          />

          <input
            placeholder="Email"
            className="w-full p-4 rounded-lg bg-black mb-4 outline-none"
          />

          <input
            placeholder="Phone Number"
            className="w-full p-4 rounded-lg bg-black mb-4 outline-none"
          />

          <select className="w-full p-4 rounded-lg bg-black mb-4">
            <option>Property Type</option>
            <option>Villa</option>
            <option>Apartment</option>
            <option>Penthouse</option>
            <option>Bungalow</option>
          </select>

          <select className="w-full p-4 rounded-lg bg-black mb-4">
            <option>Budget Range</option>
            <option>KSh 5M - 20M</option>
            <option>KSh 20M - 50M</option>
            <option>KSh 50M+</option>
          </select>

          <textarea
            placeholder="Tell us what you need..."
            className="w-full p-4 rounded-lg bg-black h-40"
          />

          <button className="w-full mt-6 py-4 rounded-full bg-gradient-to-r from-yellow-700 to-yellow-500 text-black font-bold">
            Send Inquiry
          </button>
        </div>
      </div>
    </section>
  );
}

export default Contact;