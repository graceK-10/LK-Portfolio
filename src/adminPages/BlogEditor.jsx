// src/adminPages/BlogEditor.jsx
import { useEffect, useMemo, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../lib/api";
import { UserContext } from "../context/UserContext";

// ---- Config (match BlogNew.jsx) ----
const KUMA_TAGS = [
  "Noxy's Note",
  "PTA",
  "Living Library",
  "Altered State",
  "General Article",
  "Noxy Editor",
  "Brett Editor",
  "Johann Male Power",
  "Mirishin Female Power",
];

const DISPLAY_CATEGORY_BY_TAG = {
  pta: "PTA",
  "living-library": "Living Library",
  "altered-state": "Altered State",
  "noxy-editor": "Noxy Editor",
  "brett-editor": "Brett Editor",
  "johann-male-power": "Johann Male Power",
  "mirishin-female-power": "Mirishin Female Power",
  "general-article": "General Article",
};

const kuma = {
  bg: "#fff",
  card: "#fff",
  gold: "#9b9324",
  gold2: "#a39d3e",
  teal: "#11dfdf",
  tealHover: "#0bbaba",
  text: "#000",
  textMuted: "#737373",
  border: "rgba(255,255,255,0)",
};

// ---- Helpers ----
const normalizeTag = (t) => t.toLowerCase().trim().replace(/\s+/g, "-");

// Try to map normalized tags back to their display labels from KUMA_TAGS:
const toDisplayTags = (tags = []) => {
  const map = new Map(KUMA_TAGS.map((d) => [normalizeTag(d), d]));
  return tags
    .map((t) => map.get(normalizeTag(t)) || t) // fallback to raw if unknown
    .filter(Boolean);
};

// Derive display category like BlogNew.jsx
const deriveCategoryFromTags = (tags = []) => {
  const normalized = tags.map(normalizeTag);
  const primary = normalized.find((t) => DISPLAY_CATEGORY_BY_TAG[t]);
  return DISPLAY_CATEGORY_BY_TAG[primary] || "General Article";
};

// Minimal shape normalizer
const normalizeArticle = (doc) => ({
  _id: doc._id,
  slug: doc.slug || doc.id,
  title: doc.title || "",
  subheading: doc.subheading || "",
  content: doc.content || "",
  imageUrl: doc.imageUrl || doc.image || "",
  author: doc.author || doc.name || "",
  date: doc.date || doc.publishedAt || doc.createdAt || "",
  tags: Array.isArray(doc.tags) ? doc.tags : [],
  category: doc.category || deriveCategoryFromTags(doc.tags || []),
  spotlightIndex:
    typeof doc.spotlightIndex === "number" ? doc.spotlightIndex : -1,
  relatedIds: Array.isArray(doc.relatedIds) ? doc.relatedIds : [],
});

export default function BlogEditor() {
  const { slug } = useParams(); // route: /admin/articles/:slug/edit
  const navigate = useNavigate();
  const { user: authenticated } = useContext(UserContext) ?? { user: null };

  // form state
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [articleId, setArticleId] = useState("");
  const [slugRO, setSlugRO] = useState(""); // read-only slug (you asked to edit by slug, not to edit slug)
  const [dateRO, setDateRO] = useState(""); // read-only date ISO string

  const [name, setName] = useState(""); // author
  const [title, setTitle] = useState("");
  const [subheading, setSubheading] = useState("");
  const [content, setContent] = useState("");
  const [selectedTags, setSelectedTags] = useState([]); // display labels
  // const [spotlightIndex, setSpotlightIndex] = useState(-1);

  const [imageUrl, setImageUrl] = useState("");
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  // Related articles
  const [relatedIds, setRelatedIds] = useState([]); // array of IDs

  // Comments
  const [comments, setComments] = useState([]);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // Preview revoke
  useEffect(() => {
    if (!file) {
      setPreviewUrl("");
      return;
    }
    const u = URL.createObjectURL(file);
    setPreviewUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);

  // Load article by slug
  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get(
          `/kuma-articles/slug/${encodeURIComponent(slug)}`
        );
        if (cancelled) return;
        const a = normalizeArticle(data);
        setArticleId(a._id);
        setSlugRO(a.slug || "");
        setDateRO(a.date || "");
        setName(a.author || "");
        setTitle(a.title || "");
        setSubheading(a.subheading || "");
        setContent(a.content || "");
        setImageUrl(a.imageUrl || "");
        setSelectedTags(toDisplayTags(a.tags));
        // setSpotlightIndex(a.spotlightIndex);
        setRelatedIds(a.relatedIds || []);
      } catch (err) {
        console.error("Load article failed", err);
        if (!cancelled)
          setError(err?.response?.data?.message || "Failed to load article.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Load comments
  const loadComments = async () => {
    if (!articleId) return;
    setCommentsLoading(true);
    try {
      const { data } = await api.get(`/kuma-articles/${articleId}/comments`);
      setComments(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error("Load comments failed", e);
    } finally {
      setCommentsLoading(false);
    }
  };
  useEffect(() => {
    loadComments();
  }, [articleId]);

  // Can save?
  const canSave = useMemo(() => {
    if (!title.trim()) return false;
    if (!content.trim()) return false;
    return !!articleId;
  }, [title, content, articleId]);

  // Actions
  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const deleteComment = async (commentId) => {
    if (!articleId) return;
    try {
      await api.delete(`/kuma-articles/${articleId}/comments/${commentId}`);
      setComments((prev) => prev.filter((c) => c._id !== commentId));
    } catch (e) {
      console.error("Delete comment failed", e);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!canSave || saving) return;
    setSaving(true);
    setError("");

    try {
      // Handle optional image upload
      let finalImageUrl = imageUrl?.trim() || "";
      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        const up = await api.post("/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        finalImageUrl = up?.data?.url || "";
      }

      if (!finalImageUrl || finalImageUrl.startsWith("blob:")) {
        setError(
          "Please upload an image or paste a valid permanent image URL."
        );
        setSaving(false);
        return;
      }

      // Normalize tags for save
      const normalizedTags = Array.from(
        new Set(selectedTags.map(normalizeTag))
      );

      // Category derived like new
      const category = deriveCategoryFromTags(normalizedTags);

      // Build update payload — NOTE: NO date in payload (locked)
      const payload = {
        title,
        subheading,
        content,
        imageUrl: finalImageUrl,
        image: finalImageUrl,
        author: name,
        tags: normalizedTags,
        category,
        // spotlightIndex,
        relatedIds,
        // slug intentionally omitted (read-only); date omitted (read-only)
      };

      const res = await api.put(`/kuma-articles/${articleId}`, payload);
      if (res?.status === 200) {
        setShowPopup(true);
        setTimeout(() => {
          setShowPopup(false);
          navigate("/admin/content");
        }, 3000);
      } else {
        setError("Failed to save article.");
      }
    } catch (err) {
      console.error("Save article failed", err);
      setError(err?.response?.data?.message || "Failed to save article.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center text-gray-600">
        Loading…
      </div>
    );
  }

  return (
    <section
      className="min-h-screen w-full mt-10 rounded-2xl"
      style={{ color: kuma.text }}
    >
           {showPopup && (
        <div className="fixed inset-0 z-100 flex items-center justify-center">
          <div className="rounded-xl bg-[#9b9324] text-white px-6 py-4 shadow-2xl text-center">
            Article updated successfully! Redirecting…
          </div>
        </div>
      )}
      <div className="mx-auto max-w-full px-4 md:px-0">
        <div
          className="w-full rounded-2xl shadow-2xl"
          style={{ background: kuma.card, border: `1px solid ${kuma.border}` }}
        >
          <form onSubmit={handleSave} className="p-6 md:p-10">
            {/* Top bar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p
                className="text-xs md:text-sm"
                style={{ color: kuma.textMuted }}
              >
                Editing: <strong style={{ color: kuma.text }}>{slugRO}</strong>{" "}
                • Created:{" "}
                <strong style={{ color: kuma.text }}>
                  {dateRO ? new Date(dateRO).toLocaleString() : "Unknown date"}
                </strong>
              </p>
              <span
                className="text-xs md:text-sm"
                style={{ color: kuma.textMuted }}
              >
                {`User: ${
                  authenticated?.username ||
                  authenticated?.name ||
                  authenticated?.email ||
                  "Unknown"
                }`}
              </span>
              {error && (
                <span className="text-red-500 text-sm font-semibold">
                  {error}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* LEFT COLUMN (Meta) */}
              <div className="space-y-6">
                {/* Author */}
                <div>
                  <label className="block mb-2">Author</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Author Name"
                    className="w-full px-4 py-3 rounded-xl text-lg outline-none"
                    style={{
                      background: "#E5E7EB",
                      color: kuma.text,
                      border: `1px solid ${kuma.border}`,
                    }}
                  />
                </div>

                {/* Date (READ-ONLY) */}
                <div>
                  <label className="block mb-2">Date & time (locked)</label>
                  <input
                    type="text"
                    value={
                      dateRO
                        ? new Date(dateRO).toLocaleString()
                        : "Unknown date"
                    }
                    readOnly
                    className="w-full px-4 py-3 rounded-xl text-lg outline-none opacity-80 cursor-not-allowed"
                    style={{
                      background: "#E5E7EB",
                      color: kuma.text,
                      border: `1px solid ${kuma.border}`,
                    }}
                  />
                </div>

                {/* Image URL */}
                <div>
                  <label className="block mb-2">Or paste image URL</label>
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://…"
                    className="w-full px-4 py-2 rounded-lg outline-none"
                    style={{
                      background: "#E5E7EB",
                      color: kuma.text,
                      border: `1px solid ${kuma.border}`,
                    }}
                  />

                  {(previewUrl || imageUrl) && (
                    <div className="mt-3">
                      <img
                        src={previewUrl || imageUrl}
                        alt="Preview"
                        className="rounded-lg max-h-48 object-cover"
                        style={{ border: `1px solid ${kuma.border}` }}
                      />
                    </div>
                  )}
                </div>

                {/* Tags */}
                <div>
                  <label className="block mb-2">Categories</label>
                  <div className="flex flex-wrap gap-2">
                    {KUMA_TAGS.map((tag) => {
                      const active = selectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className="px-3 py-2 rounded-full text-xs md:text-sm font-semibold transition-all"
                          style={{
                            background: active ? kuma.gold : "#E5E7EB",
                            color: active ? "#000" : kuma.text,
                            border: `1px solid ${
                              active ? kuma.gold2 : kuma.border
                            }`,
                          }}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Image upload */}
                <div>
                  <label className="block mb-2 px-2 py-1 rounded">
                    Upload cover image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="w-full text-sm px-4 py-3 rounded-lg"
                    style={{ color: kuma.text, backgroundColor: "#E5E7EB" }}
                  />
                </div>



                {/* Spotlight */}
                {/* <div>
                  <label className="block mb-2">Spotlight placement</label>
                  <select
                    value={spotlightIndex}
                    onChange={(e) =>
                      setSpotlightIndex(parseInt(e.target.value))
                    }
                    className="w-full px-4 py-2 rounded-lg outline-none"
                    style={{
                      background: "#E5E7EB",
                      color: kuma.text,
                      border: `1px solid ${kuma.border}`,
                    }}
                  >
                    <option value={-1}>Do not feature</option>
                    <option value={0}>Hero Spotlight</option>
                    <option value={1}>Secondary Spotlight</option>
                  </select>
                </div> */}
              </div>

              {/* RIGHT COLUMN (spans two) */}
              <div className="lg:col-span-2 space-y-8">
                {/* Title */}
                <div>
                  <label className="block mb-2">Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Article title"
                    required
                    className="w-full px-4 py-3 rounded-xl text-lg outline-none"
                    style={{
                      background: "#E5E7EB",
                      color: kuma.text,
                      border: `1px solid ${kuma.border}`,
                    }}
                  />
                </div>

                {/* Subheading */}
                <div>
                  <label className="block mb-2">Subheading</label>
                  <input
                    type="text"
                    value={subheading}
                    onChange={(e) => setSubheading(e.target.value)}
                    placeholder="Short description"
                    className="w-full px-4 py-3 rounded-xl outline-none"
                    style={{
                      background: "#E5E7EB",
                      color: kuma.text,
                      border: `1px solid ${kuma.border}`,
                    }}
                  />
                </div>

                {/* Content */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label>Content</label>
                    <span className="text-xs" style={{ color: kuma.textMuted }}>
                      Tip: paste from your editor; formatting supported later
                    </span>
                  </div>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your content…"
                    rows={16}
                    className="w-full p-4 rounded-xl outline-none leading-relaxed"
                    style={{
                      background: "#E5E7EB",
                      color: kuma.text,
                      border: `1px solid ${kuma.border}`,
                      resize: "vertical",
                    }}
                  />
                </div>

                {/* Comments Manager */}
                <div
                  className="rounded-xl p-4"
                  style={{ background: "#F3F4F6" }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold">Comments</h3>
                    <button
                      type="button"
                      onClick={loadComments}
                      className="text-xs underline"
                    >
                      Refresh
                    </button>
                  </div>

                  {commentsLoading ? (
                    <div className="text-sm">Loading comments…</div>
                  ) : comments.length ? (
                    <div className="overflow-auto">
                      <table className="min-w-full text-sm">
                        <thead>
                          <tr className="text-left border-b">
                            <th className="py-2 pr-3">Name</th>
                            <th className="py-2 pr-3">Email</th>
                            <th className="py-2 pr-3">Comment</th>
                            <th className="py-2 pr-3">Date & Time</th>
                            <th className="py-2 pr-3"></th>
                          </tr>
                        </thead>
                        <tbody>
                          {comments.map((c) => (
                            <tr key={c._id} className="border-b align-top">
                              <td className="py-2 pr-3">
                                {c.name || "Anonymous"}
                              </td>
                              <td className="py-2 pr-3">{c.email || "—"}</td>
                              <td className="py-2 pr-3 max-w-[420px]">
                                <div className="whitespace-pre-wrap wrapbreak-word">
                                  {c.text}
                                </div>
                              </td>
                              <td className="py-2 pr-3">
                                {c.createdAt
                                  ? new Date(c.createdAt).toLocaleString()
                                  : "—"}
                              </td>
                              <td className="py-2 pr-3">
                                <button
                                  type="button"
                                  onClick={() => deleteComment(c._id)}
                                  className="px-3 py-1 border rounded text-red-600"
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-sm text-gray-600">
                      No comments yet.
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="px-5 py-3 rounded-lg font-semibold"
                    style={{
                      color: kuma.text,
                      border: `1px solid ${kuma.border}`,
                      background: "transparent",
                    }}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={!canSave || saving}
                    className="px-6 py-3 rounded-lg font-semibold transition-all"
                    style={{
                      background: saving ? kuma.gold2 : kuma.gold,
                      color: "#000",
                      opacity: !canSave || saving ? 0.7 : 1,
                    }}
                  >
                    {saving ? "Saving…" : "Save Changes"}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Footer hint */}
        <div
          className="max-w-6xl mx-auto mt-6 text-xs"
          style={{ color: kuma.textMuted }}
        >
          Editing article <b>{slugRO}</b>. Date is locked. Related articles and
          comments are managed here.
        </div>
      </div>
    </section>
  );
}
