function News() {
  const news = [
    {
      title: "Nairobi Luxury Market Surges in 2026",
      description:
        "Prime locations like Karen, Runda, and Westlands continue attracting high-net-worth investors.",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
      date: "June 2026",
    },
    {
      title: "Beachfront Properties in Diani Gain Value",
      description:
        "Coastal investments are seeing increased demand from both local and foreign buyers.",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
      date: "May 2026",
    },
    {
      title: "Why Smart Investors Choose Kenya Real Estate",
      description:
        "Property remains one of the strongest wealth-preservation assets in East Africa.",
      image:
        "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop",
      date: "April 2026",
    },
  ];

  return (
    <section id="news" className="px-8 md:px-16 py-24 bg-[#0c0c0c]">
      <p className="uppercase tracking-[0.4em] text-yellow-500">
        Latest News
      </p>

      <h2 className="text-4xl md:text-6xl font-bold mt-4">
        Market
        <span className="block text-yellow-500">Insights & Trends</span>
      </h2>

      <p className="mt-6 text-gray-400 max-w-3xl">
        Stay updated with premium real estate trends, market analysis, and
        investment opportunities across Kenya.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {news.map((item, index) => (
          <div
            key={index}
            className="group bg-zinc-900 rounded-3xl overflow-hidden border border-yellow-500/10 hover:border-yellow-500/30 hover:shadow-2xl hover:shadow-yellow-500/10 transition duration-500"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-60 object-cover group-hover:scale-110 transition duration-700"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-yellow-500 text-sm">{item.date}</p>

              <h3 className="text-xl font-bold mt-3 group-hover:text-yellow-500 transition">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-400">
                {item.description}
              </p>

              <button className="mt-6 text-yellow-500 font-semibold hover:translate-x-2 transition">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default News;