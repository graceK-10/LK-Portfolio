// src/components/LatestNewsSection.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

import backgroundImage from "../assets/images/Page_4_and_5_Background.png";
import wellnessImage from "../assets/images/wellness-1.png";
import energyDrinkImage from "../assets/images/energy_drink.png";
import egoDeathImage from "../assets/images/ego-death.png";

const fallbackImages = [wellnessImage, energyDrinkImage, egoDeathImage];

const LatestNewsSection = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGeneralArticles = async () => {
      try {
        const { data } = await api.get("/kuma-articles", {
          params: {
            tag: "general-article",   // 🔑 fetch only this tag from backend
            limit: 3,
            // status: "posted",
          },
        });
        // defensive client-side filter in case backend returns extras
        const list = Array.isArray(data) ? data : [];
        setArticles(
          list.filter(a =>
            (a?.tags || a?.tag || [])
              .toString()
              .toLowerCase()
              .includes("general-article")
          )
        );
      } catch (err) {
        console.error("Failed to load general articles:", err);
        setArticles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGeneralArticles();
  }, []);

  return (
    <section
      id="latest-news"
      className="relative min-h-screen flex flex-col items-center justify-center text-white bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0"></div>

      <div className="relative z-10 text-center px-6 max-w-5xl w-full">
        <h2 className="font-cmu text-3xl md:text-5xl font-light mb-4 text-[#e6e55c]">
          The <span className="italic">Latest</span> News
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-center">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 text-black text-center animate-pulse"
              >
                <div className="w-full h-64 rounded-2xl bg-white/40" />
                <div className="h-4 mt-4 w-3/4 mx-auto bg-white/40 rounded" />
              </div>
            ))}
          </div>
        ) : articles.length === 0 ? (
          <p className="text-gray-200 text-sm">No posts tagged “General Article” yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-center">
            {articles.map((article, index) => {
              const img =
                article?.imageUrl ||
                fallbackImages[index % fallbackImages.length];

              // Prefer slug route when available
              const to = article?.slug
                ? `/articles/${article.slug}`
                : "/articles?tag=general-article";

              return (
                <div
                  key={article._id || index}
                  className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 hover:bg-white/30 transition text-black text-center group"
                >
                  <Link to={to}>
                    <img
                      src={img}
                      alt={article?.title || "Article image"}
                      className="w-full h-64 object-cover brightness-90 group-hover:brightness-75 transition duration-300 rounded-2xl"
                    />
                  </Link>

                  <h3 className="font-semibold text-white mt-3">
                    <Link
                      to={to}
                      className="hover:text-[#e6e55c] transition-colors"
                    >
                      {article?.title || "Untitled"}
                    </Link>
                  </h3>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-12 flex flex-col items-center space-y-2 text-xs tracking-widest uppercase">
          <Link to="/articles?tag=general-article">
            <button className="bg-[#343434] px-8 py-2 text-[#e6e55c] hover:bg-[#3b3b3b] rounded-md">
              VIEW ALL GENERAL ARTICLES
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestNewsSection;
