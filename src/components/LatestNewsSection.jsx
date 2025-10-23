// src/components/LatestNewsSection.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { api } from "../lib/api";

import backgroundImage from "../assets/images/Page_4_and_5_Background.png";
import placeholderImage from "../assets/images/wellness-1.png"; // fallback

const LatestNewsSection = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGeneralArticles = async () => {
      try {
        const { data } = await api.get("/kuma-articles", {
          params: {
            category: "General Articles",
            limit: 3,
            // status is optional; by default your API returns published=true
            // status: "posted",
          },
        });
        setArticles(data || []);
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
      <div className="absolute inset-0" />

      <div className="relative z-10 text-center px-6 max-w-5xl">
        {loading ? (
          <div className="text-gray-200 text-sm">Loading articles…</div>
        ) : articles.length === 0 ? (
          <p className="text-gray-200 text-sm">No General Articles available yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-center">
            {articles.map((article) => (
              <div
                key={article._id}
                className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 hover:bg-white/30 transition text-black text-center"
              >
                {/* Image */}
                <img
                  src={article.imageUrl || placeholderImage}
                  alt={article.title}
                  className="w-full h-64 object-cover brightness-90 hover:brightness-75 transition duration-300 rounded-2xl"
                />

                {/* Clickable title (routes to ArticleView) */}
                <h3 className="font-semibold text-gray-800 mt-3">
                  <Link
                    to={`/articles/${article.slug}`}
                    className="hover:text-[#e6e55c] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h3>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-col items-center space-y-2 text-xs tracking-widest uppercase">
          <Link
            to="/articles?category=General%20Articles"
            className="bg-[#343434] px-8 py-2 text-[#e6e55c] hover:bg-[#3b3b3b] rounded-md"
          >
            VIEW ALL GENERAL ARTICLES
          </Link>
          <div className="mt-4 border border-[#e6e55c] rounded-full p-1 animate-bounce">
            <ChevronDown className="text-[#e6e55c]" size={24} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestNewsSection;
