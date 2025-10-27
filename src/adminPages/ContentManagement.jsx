import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Pencil, Trash2, Download } from "lucide-react";
import PropTypes from "prop-types";
import { api } from "../lib/api";
import placeholderImage from "../assets/images/wellness-1.png";

const PRIORITY = [
  "PTA",
  "Living Library",
  "Altered State",
  "Noxy Editor",
  "Brett Editor",
  "Johann Male Power",
  "Mirishin Female Power",
  "General Article",
];

// map normalized tag -> display category
const DISPLAY_CATEGORY_BY_TAG = {
  "pta": "PTA",
  "living-library": "Living Library",
  "altered-state": "Altered State",
  "noxy-editor": "Noxy Editor",
  "brett-editor": "Brett Editor",
  "johann-male-power": "Johann Male Power",
  "mirishin-female-power": "Mirishin Female Power",
  "general-article": "General Article",
};

const inferCategory = (article) => {
  if (article?.category && PRIORITY.includes(article.category)) return article.category;
  const rawTags = Array.isArray(article?.tags) ? article.tags : [];
  const normTags = rawTags.map((t) => String(t || "").toLowerCase().trim().replace(/\s+/g, "-"));
  const hit = normTags.find((t) => DISPLAY_CATEGORY_BY_TAG[t]);
  return hit ? DISPLAY_CATEGORY_BY_TAG[hit] : "General Article";
};

/* ---------------------- image helpers ---------------------- */
const firstDefined = (...vals) => vals.find((v) => v != null && v !== "");
const toAbsoluteUrl = (url) => {
  if (!url) return "";
  if (/^(data:|blob:|https?:)/i.test(url)) return url;
  try {
    return new URL(url, window.location.origin).toString();
  } catch {
    return url;
  }
};
const resolveImage = (a) => {
  const chosen = firstDefined(
    a?.imageUrl,
    a?.image,
    a?.coverImage,
    a?.thumbnail,
    a?.heroImage,
    a?.featuredImage
  );
  return toAbsoluteUrl(chosen) || placeholderImage;
};
/* ----------------------------------------------------------- */

function formatDate(input) {
  if (!input) return "";
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return input;
  return d.toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" });
}

function exportToCSV(filename, rows) {
  if (!rows?.length) return;
  const headers = ["Title", "Category", "PostedDate", "Status", "ImageURL", "ID"];
  const escape = (v) =>
    `"${String(v ?? "").replaceAll(`"`, `""`).replaceAll(/\r?\n/g, " ")}"`;
  const csv = [headers.join(",")]
    .concat(
      rows.map((r) =>
        [
          escape(r.title),
          escape(r.category),
          escape(r.postedAt || r.date || r.createdAt),
          escape(r.status),
          escape(resolveImage(r)),
          escape(r._id),
        ].join(",")
      )
    )
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.setAttribute("download", filename);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ---------------------- relevance ranking ---------------------- */
const normalize = (s) => String(s || "").toLowerCase().trim();
const words = (s) => normalize(s).split(/[\s\-_/.,|]+/).filter(Boolean);

function scoreArticle(a, term) {
  if (!term) return 0;
  const t = normalize(term);
  const tWords = words(term);

  const title = normalize(a.title);
  const sub = normalize(a.subheading || a.subtitle);
  const keys = Array.isArray(a.keywords) ? normalize(a.keywords.join(" ")) : "";

  let score = 0;

  // Exact match boosts
  if (title === t) score += 1000;
  if (sub === t) score += 400;

  // Starts-with boosts
  if (title.startsWith(t)) score += 600;
  if (sub.startsWith(t)) score += 250;

  // Whole-word matches
  const titleWords = words(title);
  const subWords = words(sub);
  const keyWords = words(keys);

  tWords.forEach((w) => {
    if (titleWords.includes(w)) score += 180;
    if (subWords.includes(w)) score += 90;
    if (keyWords.includes(w)) score += 120;
  });

  // Substring matches (lower weight)
  if (title.includes(t)) score += 120;
  if (sub.includes(t)) score += 60;
  if (keys.includes(t)) score += 80;

  // Recency as tiny tiebreaker (newer wins)
  const ts = new Date(a.postedAt || a.date || a.createdAt || 0).getTime() || 0;
  score += ts / 1e12; // keep tiny so textual relevance dominates

  return score;
}

const relevanceComparator = (term) => (a, b) => {
  const sb = scoreArticle(b, term);
  const sa = scoreArticle(a, term);
  if (sb !== sa) return sb - sa;
  // Final tiebreaker: newer first
  const da = new Date(a.postedAt || a.date || a.createdAt || 0).getTime();
  const db = new Date(b.postedAt || b.date || b.createdAt || 0).getTime();
  return db - da;
};

const dateComparatorDesc = (a, b) => {
  const da = new Date(a.postedAt || a.date || a.createdAt || 0).getTime();
  const db = new Date(b.postedAt || b.date || b.createdAt || 0).getTime();
  return db - da;
};
/* ---------------------------------------------------------------- */

function ArticleCard({ article, onEdit, onDelete }) {
  const imgSrc = resolveImage(article);
  const posted = article?.postedAt || article?.date || article?.createdAt || null;

  return (
    <div className="group flex flex-col bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="aspect-4/3 w-full bg-gray-100 overflow-hidden">
        <img
          src={imgSrc}
          alt={article?.title || "Article image"}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = placeholderImage;
          }}
        />
      </div>

      <div className="flex flex-col flex-1 p-3">
        <h4 className="text-sm font-semibold text-gray-900 line-clamp-2">
          {article?.title ?? "Untitled"}
        </h4>
        <p className="mt-1 text-xs text-gray-500">{posted ? formatDate(posted) : "—"}</p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <button
            onClick={() => onEdit(article)}
            className="inline-flex items-center gap-1 rounded-md border border-gray-300 px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50"
          >
            <Pencil size={12} />
            Edit
          </button>
          <button
            onClick={() => onDelete(article)}
            className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
          >
            <Trash2 size={12} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

ArticleCard.propTypes = {
  article: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default function ContentManagement() {
  const navigate = useNavigate();
  const [allArticles, setAllArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [error, setError] = useState("");

  
const handleEdit = (article) => {
  if (!article?.slug) return;
  navigate(`/admin/articles/${article.slug}/edit`);
};

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        setLoading(true);
        setError("");
        const { data } = await api.get("/kuma-articles", { params: { limit: 1000 } });
        if (!alive) return;
        setAllArticles(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Failed to load articles:", e);
        if (alive) setError("Failed to load articles.");
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, []);

  // Filter by query (kept same behavior)
  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return allArticles;
    return allArticles.filter((a) => {
      const title = (a.title || "").toLowerCase();
      const sub = (a.subheading || a.subtitle || "").toLowerCase();
      const keys = Array.isArray(a.keywords) ? a.keywords.join(" ").toLowerCase() : "";
      return title.includes(term) || sub.includes(term) || keys.includes(term);
    });
  }, [q, allArticles]);

  // ⬇️ ADD this near your other useMemos
const topResults = useMemo(() => {
  const term = q.trim();
  if (!term) return [];
  return filtered.slice().sort(relevanceComparator(term));
}, [q, filtered]);


  // Group into categories
  const grouped = useMemo(() => {
    const map = new Map();
    PRIORITY.forEach((cat) => map.set(cat, []));
    filtered.forEach((a) => {
      const cat = inferCategory(a);
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat).push(a);
    });
    return PRIORITY.map((cat) => ({ category: cat, items: map.get(cat) || [] }));
  }, [filtered]);

  const handleDelete = async (article) => {
    const ok = window.confirm(`Delete "${article.title}"?`);
    if (!ok) return;
    try {
      await api.delete(`/kuma-articles/${article._id}`);
      setAllArticles((prev) => prev.filter((a) => a._id !== article._id));
    } catch (e) {
      console.error("Delete failed:", e);
      alert("Failed to delete. Please try again.");
    }
  };
  const handleExport = () =>
    exportToCSV(`kuma_articles_${new Date().toISOString().slice(0, 10)}.csv`, filtered);

  return (
    <div className="min-h-screen bg-[#f6f6f4] mt-10 rounded-2xl">
      {/* Header */}
      <header className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10 py-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">Content Management</h1>

          <div className="flex items-center gap-3">
            {/* Search */}
            <label className="relative flex items-center">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2" size={18} />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by title or keywords…"
                className="w-72 rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm text-gray-800 placeholder-gray-400 focus:border-gray-400 focus:outline-none focus:ring-0"
              />
            </label>

            {/* Export */}
            <button
              onClick={handleExport}
              disabled={!filtered.length}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50 disabled:opacity-50"
            >
              <Download size={16} />
              Export CSV
            </button>
          </div>
        </div>
      </header>

      {/* Body */}
      <main className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10 pb-16">
        {loading ? (
          <div className="text-gray-600">Loading articles…</div>
        ) : error ? (
          <div className="text-red-600">{error}</div>
        ) : (
          <>
            {grouped.every((g) => g.items.length === 0) ? (
              <div className="rounded-xl border border-gray-200 bg-[#9b9324] p-6 text-gray-600">
                No articles found{q ? ` for “${q}”` : ""}.
              </div>
            ) : null}

{q.trim() && topResults.length > 0 && (
  <section>
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-lg font-semibold text-gray-900">Top results</h2>
      <span className="text-sm text-gray-500">
        {topResults.length} match{topResults.length === 1 ? "" : "es"}
      </span>
    </div>

    <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {topResults.map((article) => (
        <ArticleCard
          key={`top-${article._id}`}
          article={article}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ))}
    </div>
  </section>
)}


            <div className="space-y-10">
              {grouped.map(({ category, items }) => {
                // If searching, sort this category by relevance, else by date
                const sorted = items
                  .slice()
                  .sort(q.trim() ? relevanceComparator(q) : dateComparatorDesc);

                return (
                  <section key={category}>
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-gray-900">{category}</h2>
                      <span className="text-sm text-gray-500">
                        {items.length} article{items.length === 1 ? "" : "s"}
                      </span>
                    </div>

                    {sorted.length === 0 ? (
                      <div className="rounded-lg border border-dashed border-gray-300 p-4 text-sm text-gray-500">
                        No articles in this category.
                      </div>
                    ) : (
                      <div
                        className="
                          grid gap-5
                          sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5
                        "
                      >
                        {sorted.map((article) => (
                          <ArticleCard
                            key={article._id}
                            article={article}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                          />
                        ))}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
