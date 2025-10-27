// src/pages/ArticlesPage.jsx
import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { Menu } from "lucide-react";
import Footer from "../components/Footer";
import backgroundImage from "../assets/images/BG3.png";
import placeholderImage from "../assets/images/wellness-1.png";
import { api } from "../lib/api";

/* -----------------------------------------------
   Category & Tag Helpers
------------------------------------------------ */
const CATS = {
  PTA: "People Are Talking About",
  LIVING: "Living Library",
  ALTERED: "Altered State",
  GENERAL: "General Article",
  CONTRIBUTORS: "Contributors",
};

// Normalize tags to a lowercased, trimmed array of strings
const normTags = (tags = []) =>
  Array.isArray(tags)
    ? tags.map((s) => String(s || "").toLowerCase().trim())
    : String(tags || "").toLowerCase().trim().split(",");

/** Map backend tags -> UI category label (non-contributor categories) */
const toDisplayCategory = (tags = []) => {
  const t = normTags(tags);
  if (t.includes("pta")) return CATS.PTA;
  if (t.includes("living library") || t.includes("living-library")) return CATS.LIVING;
  if (t.includes("altered state") || t.includes("altered-state")) return CATS.ALTERED;
  if (t.includes("general article") || t.includes("general-article")) return CATS.GENERAL;
  return CATS.GENERAL;
};

/** Map tags -> contributor display name (or null) */
const getContributorName = (tags = []) => {
  const t = normTags(tags);
  if (t.includes("noxy editor") || t.includes("noxy-editor")) return "Noxy";
  if (t.includes("brett editor") || t.includes("brett-editor")) return "Brett";
  if (t.includes("johann male power") || t.includes("johann-male-power")) return "Johann";
  if (t.includes("mirishin female power") || t.includes("mirishin-female-power")) return "Mirishin";
  return null;
};

const ArticlesPage = () => {
  // scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const location = useLocation();

  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedContributor, setSelectedContributor] = useState(null);

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all articles once and transform to the shape this page needs
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/kuma-articles", {
          params: {
            // status: "posted", // uncomment if your API requires status filtering
          },
        });

        const transformed = (data || []).map((doc) => {
          const contributorName = getContributorName(doc.tags || []);
          const hasContributor = Boolean(contributorName);

          const baseCategory = toDisplayCategory(doc.tags || []);
          // For filtering: put any contributor piece under the "Contributors" tab
          const category = hasContributor ? CATS.CONTRIBUTORS : baseCategory;
          // For the badge shown on the card: prefer the contributor name if present
          const badge = hasContributor ? contributorName : baseCategory;

          return {
            id: doc._id,
            title: doc.title,
            slug: doc.slug,
            image: doc.imageUrl || placeholderImage,
            category,          // used for filtering
            badge,             // shown on the card header
            description: doc.subheading || "",
            author: doc.author || "Editorial Team",
            contributor: hasContributor,
            contributorName,
          };
        });

        setArticles(transformed);
      } catch (err) {
        console.error("Failed to load articles", err);
        setError(err?.response?.data?.message || "Couldn't load articles.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Deep-link support: open Contributors tab and preselect a contributor from URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlFilter = params.get("filter");
    const urlContributor = params.get("contributor");

    if (urlFilter === CATS.CONTRIBUTORS || urlContributor) {
      setSelectedFilter(CATS.CONTRIBUTORS);
      if (urlContributor && ["Brett", "Johann", "Noxy", "Mirishin"].includes(urlContributor)) {
        setSelectedContributor(urlContributor);
      }
    }
  }, [location.search]);

  const mainFilters = [
    "All",
    CATS.PTA,
    CATS.LIVING,
    CATS.ALTERED,
    CATS.GENERAL,
    CATS.CONTRIBUTORS,
  ];

  const contributors = ["Brett", "Johann", "Noxy", "Mirishin"];

  // Filtering
  let filteredArticles = articles;
  if (selectedFilter !== "All") {
    if (selectedFilter === CATS.CONTRIBUTORS) {
      filteredArticles = articles.filter((a) => a.contributor);
      if (selectedContributor) {
        filteredArticles = filteredArticles.filter(
          (a) => a.contributorName === selectedContributor
        );
      }
    } else {
      filteredArticles = articles.filter((a) => a.category === selectedFilter);
    }
  }

  return (
    <section className="relative min-h-screen w-full bg-cover bg-center">
      <div className="absolute inset-0">
        <img src={backgroundImage} className="w-full h-full object-cover" alt="" />
      </div>
      <div className="absolute inset-0 bg-white/20" />

      <nav className="py-4 px-6 flex justify-between items-center relative">
        <div className="group">
          <button className="text-white hover:text-[#7b977f]">
            <Menu className="w-7 h-7" />
          </button>

          <ul className="hidden group-hover:block absolute bg-white rounded-lg shadow-lg mt-2 right-0 w-48 z-50">
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">
              <Link to="/">Home</Link>
            </li>
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">Shop</li>
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">
              <a href="https://cannabiz-africa.com" target="_blank" rel="noreferrer">
                Cannabiz Africa
              </a>
            </li>
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">Sign Up</li>
          </ul>
        </div>
      </nav>

      <div className="relative text-center mb-10">
        <h1 className="text-5xl font-serif text-white mb-2">Articles &amp; Features</h1>
        <p className="text-[#e6e55c]">Explore our latest insights into wellness, science, and lifestyle.</p>
      </div>

      <div className="relative flex justify-center gap-3 mt-8 flex-wrap">
        {mainFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => {
              setSelectedFilter(filter);
              setSelectedContributor(null);
            }}
            className={`px-5 py-2 rounded-full border transition-all ${
              selectedFilter === filter
                ? "bg-[#7b977f] text-white border-[#7b977f]"
                : "bg-white/80 text-gray-700 border-gray-300 hover:bg-[#e6efe8]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {selectedFilter === CATS.CONTRIBUTORS && (
        <div className="relative flex justify-center gap-3 mt-5 flex-wrap">
          {contributors.map((name) => (
            <button
              key={name}
              onClick={() =>
                setSelectedContributor(selectedContributor === name ? null : name)
              }
              className={`px-4 py-2 rounded-full border transition-all ${
                selectedContributor === name
                  ? "bg-[#7b977f] text-white border-[#7b977f]"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-[#e6efe8]"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      <div className="relative grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 p-8 max-w-6xl mx-auto">
        {loading ? (
          <p className="text-center text-gray-600 col-span-full mt-10">Loading…</p>
        ) : error ? (
          <p className="text-center text-red-600 col-span-full mt-10">{error}</p>
        ) : filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <div
              key={article.id}
              className="bg-white/80 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all"
            >
              <img
                src={article.image}
                alt={article.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-5 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-[#ada756] font-medium uppercase tracking-widest mb-2">
                    {article.badge}
                  </p>
                  <h2 className="text-xl font-semibold text-[#2d3e35]">{article.title}</h2>
                  <p className="text-sm text-[#ada756] mt-1">
                    {article.contributor
                      ? `By ${article.contributorName || article.author}`
                      : "Editorial"}
                  </p>
                  <p className="mt-3 text-gray-600">{article.description}</p>
                </div>
                <div className="mt-6">
                  <Link
                    to={`/articles/${article.slug}`}
                    className="border border-gray-800 px-6 py-2 rounded-full text-sm hover:bg-gray-800 hover:text-white transition"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-white col-span-full mt-10">NO ARTICLES FOUND.</p>
        )}
      </div>

      <div className="relative w-full">
        <Footer />
      </div>
    </section>
  );
};

export default ArticlesPage;
