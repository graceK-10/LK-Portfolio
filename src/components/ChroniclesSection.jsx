// src/components/ChroniclesSection.jsx
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

import backgroundImage from "../assets/images/Page_4_and_5_Background.png";
import wellnessImage from "../assets/images/wellness-1.png";
import energyDrinkImage from "../assets/images/energy_drink.png";
import egoDeathImage from "../assets/images/ego-death.png";

const FALLBACKS = {
  pta: wellnessImage,
  "living-library": energyDrinkImage,
  "altered-state": egoDeathImage,
};

const LABELS = {
  pta: "People Are Talking About",
  "living-library": "The Living Library",
  "altered-state": "Altered State",
};

const ChroniclesSection = () => {
  const [items, setItems] = useState({
    pta: null,
    "living-library": null,
    "altered-state": null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchByTag = (tag) =>
      api
        .get("/kuma-articles", {
          params: {
            tag,          // backend should filter by tag
            limit: 1,     // just the latest/featured one
            // status: "posted", // uncomment if your API needs it
          },
        })
        .then(({ data }) => (Array.isArray(data) && data[0]) || null)
        .catch(() => null);

    (async () => {
      try {
        const [pta, living, altered] = await Promise.all([
          fetchByTag("pta"),
          fetchByTag("living-library"),
          fetchByTag("altered-state"),
        ]);
        setItems({
          pta,
          "living-library": living,
          "altered-state": altered,
        });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const cards = ["pta", "living-library", "altered-state"].map((tag) => {
    const art = items[tag];
    return {
      tag,
      category: LABELS[tag],
      title: art?.title || "Coming soon",
      image: art?.imageUrl || FALLBACKS[tag],
      slug: art?.slug || "",
      to: art?.slug ? `/articles/${art.slug}` : "/articles",
    };
  });

  return (
    <section
      id="chronicles"
      className="relative min-h-screen flex flex-col items-center justify-center text-white bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0" />

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <h2 className="font-cmu text-3xl md:text-5xl font-light mb-4 text-[#e6e55c]">
          The <span className="italic">Kuma</span> Chronicles
        </h2>
        <p className="uppercase tracking-wide text-sm md:text-base font-semibold mb-12">
          A collection of shared wisdom, current affairs, and all things culture.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-center">
          {(loading ? [0, 1, 2] : cards).map((card, idx) =>
            loading ? (
              <div
                key={idx}
                className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 animate-pulse"
              >
                <div className="h-4 w-1/2 mx-auto bg-white/50 rounded mb-3" />
                <div className="w-full h-64 rounded-2xl bg-white/50" />
                <div className="h-4 w-3/4 mx-auto bg-white/50 rounded mt-3" />
              </div>
            ) : (
              <div
                key={card.tag}
                className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 hover:bg-white/30 transition text-black text-center"
              >
                <p className="font-light text-[#343434] mb-3">{card.category}</p>
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-64 object-cover brightness-90 hover:brightness-75 transition duration-300 rounded-2xl"
                />
                <Link
                  to={card.to}
                  className="font-semibold text-black hover:text-[#ffd700] transition-colors duration-300"
                >
                  {card.title}
                </Link>
              </div>
            )
          )}
        </div>

        <div className="mt-12 flex flex-col items-center space-y-2 text-xs tracking-widest uppercase">
          <span>Scroll to see previous articles</span>
          <div className="mt-4 border border-[#e6e55c] rounded-full p-1 animate-bounce">
            <ChevronDown className="text-[#e6e55c]" size={24} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChroniclesSection;
