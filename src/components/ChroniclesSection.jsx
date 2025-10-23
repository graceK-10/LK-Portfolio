// src/components/ChroniclesSection.jsx
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

import backgroundImage from "../assets/images/Page_4_and_5_Background.png";
import wellnessImage from "../assets/images/wellness-1.png";
import energyDrinkImage from "../assets/images/energy_drink.png";
import egoDeathImage from "../assets/images/ego-death.png";

// simple fallback if you don't yet have backend slugs:
const slugify = (s) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

const ChroniclesSection = () => {
  const articles = [
    {
      category: "People Are Talking About",
      title: "The Benefits of Psychedelic therapy",
      images: wellnessImage,
      slug: "the-benefits-of-psychedelic-therapy",
    },
    {
      category: "The Living Library",
      title: "What happens to your body when you have an energy drink",
      images: energyDrinkImage,
      slug: "what-happens-to-your-body-when-you-have-an-energy-drink",
    },
    {
      category: "Altered State",
      title: "The Science Behind Ego Death",
      images: egoDeathImage,
      slug: "the-science-behind-ego-death",
    },
  ];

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
          {articles.map((article, index) => {
            const handle = article.slug || slugify(article.title);
            return (
              <div
                key={index}
                className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 hover:bg-white/30 transition text-black text-center"
              >
                <p className="font-light text-[#343434] mb-3">
                  {article.category}
                </p>
                <img
                  src={article.images}
                  alt={article.title}
                  className="w-full h-64 object-cover brightness-90 group-hover:brightness-75 transition duration-300 rounded-2xl"
                />

                {/* Clickable title -> slug URL */}
                <Link
                  to={`/articles/${handle}`}
                  className="font-semibold text-black hover:text-[#ffd700] transition-colors duration-300"
                >
                  {article.title}
                </Link>
              </div>
            );
          })}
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
