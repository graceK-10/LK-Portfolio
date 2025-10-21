import { useState, useEffect, useContext, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { api } from "../lib/api";
import ReactQuill from '../shims/react-quill';

// NOTE: We avoid react-quill to keep React 19 happy. Using a robust textarea for now.
// If you want TipTap later, it's a clean swap (see note at bottom).

// If your context is different, swap this import:
import { UserContext } from "../context/UserContext"; // or "../context/ContextProvider"

const KUMA_TAGS = [
  // tailor to your Kuma content taxonomy
  "male health",
  "female health",
  "brett column",
  "cannabis culture",
  "skincare",
  "wellness",
  "research",
  "news",
  "breaking",
];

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

export default function BlogNew() {
  const { user: authenticated } = useContext(UserContext) ?? { user: null };
  const navigate = useNavigate();

  // form state
  const [startDate, setStartDate] = useState(new Date());
  const [name, setName] = useState(
    authenticated?.role === "admin" ? "" : authenticated?.name || ""
  );
  const [title, setTitle] = useState("");
  const [subheading, setSubheading] = useState("");
  const [content, setContent] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [spotlightIndex, setSpotlightIndex] = useState(-1);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // preview revoke
  useEffect(() => {
    if (!file) {
      setPreviewUrl("");
      return;
    }
    const u = URL.createObjectURL(file);
    setPreviewUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);

  const canSubmit = useMemo(() => {
    if (!title.trim()) return false;
    if (!content.trim()) return false;
    return true;
  }, [title, content]);

  const normalizeTag = (t) => t.toLowerCase().trim().replace(/\s+/g, "-");
  const slugify = (text) =>
    text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  async function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    setError("");

    try {
      const isoDate = startDate.toISOString();

      // Upload image if provided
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
        setError("Please upload an image or paste a valid permanent image URL.");
        setSubmitting(false);
        return;
      }

      const normalizedSelected = selectedTags.map(normalizeTag);
      const withBreaking = normalizedSelected.includes("breaking");
      const normalizedTags = Array.from(
        new Set([...normalizedSelected, ...(withBreaking ? ["breaking"] : [])])
      );

      const newPost = {
        id: slugify(title),
        name,
        userName:
          authenticated?.username ||
          authenticated?.userName ||
          authenticated?.email ||
          "Unknown",
        userRole: authenticated?.role || "editor",
        date: isoDate,
        title,
        subheading,
        imageUrl: finalImageUrl,
        content,
        timestamp: new Date().toISOString(),
        tags: normalizedTags,
        comments: [],
        status: (authenticated?.role || "").toLowerCase() === "admin" ? "posted" : "pending",
      };

      const res = await api.post("/blogs", newPost);
      if (res?.status === 200 || res?.status === 201) {
        // Spotlight is optional; wire your own service if needed
        // if (spotlightIndex !== -1) await setSpotlightPost(newPost.id, newPost, spotlightIndex);
        navigate("/"); // or navigate to /kuma/articles
      } else {
        setError("Failed to create post.");
      }
    } catch (err) {
      console.error("Create post error:", err);
      setError(err?.response?.data?.message || err?.message || "Error creating post.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      className="min-h-screen w-full mt-10"
      style={{ background: kuma.bg, color: kuma.text }}
    >
      {/* Header / hero */}
      <div className="w-full px-6 md:px-10 py-2 md:py-5 border-b" style={{ borderColor: kuma.border }}>
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-2xl font-[CMUSerifRoman]">
            <span style={{ color: kuma.text }}>Create a </span>
            <span className="italic" style={{ color: kuma.gold }}>
              Kuma
            </span>{" "}
            <span style={{ color: kuma.text }}>Article</span>
          </h1>
      
        </div>
      </div>

      {/* Form card */}
      <div className="w-full px-6 md:px-10">
        <div
          className="max-w-6xl mx-auto rounded-2xl shadow-2xl"
          style={{ background: kuma.card, border: `1px solid ${kuma.border}` }}
        >
          <form onSubmit={handleSubmit} className="p-6 md:p-10">
            {/* Logged in banner */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs md:text-sm" style={{ color: kuma.textMuted }}>
                Logged in as{" "}
                <strong style={{ color: kuma.text }}>
                  {authenticated?.username ||
                    authenticated?.name ||
                    authenticated?.email ||
                    "Unknown"}
                </strong>{" "}
                ({authenticated?.role || "unknown"})
              </p>
              {error && (
                <span className="text-red-400 text-sm font-semibold">
                  {error}
                </span>
              )}
            </div>

            {/* Grid: left meta, right content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* LEFT COLUMN */}
              <div className="space-y-6">
                {/* Author name */}
                <div>
                  <label className="block mb-2" style={{ color: kuma.text }}>
                    Author
                  </label>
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

                {/* Date */}
                <div>
                  <label className="block mb-2" style={{ color: kuma.text }}>
                    Date & time
                  </label>
                  <DatePicker
                    selected={startDate}
                    onChange={(d) => setStartDate(d)}
                    showTimeSelect
                    timeFormat="HH:mm"
                    timeIntervals={15}
                    dateFormat="MMM d, yyyy h:mm aa"
                    className="w-full px-4 py-3 rounded-xl text-lg outline-none"
                    wrapperClassName="w-full"
                    popperClassName="z-50"
                    calendarClassName="border-0"
                    // input style
                    customInput={
                      <input
                        className="w-full px-4 py-2 rounded-lg outline-none"
                        style={{
                          background: "#E5E7EB",
                          color: kuma.text,
                          border: `1px solid ${kuma.border}`,
                        }}
                      />
                    }
                  />
                </div>

                                {/* Image URL */}
                <div>
                  <label className="block mb-2" style={{ color: kuma.text }}>
                    Or paste image URL
                  </label>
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
                  <p className="mt-1 text-xs" style={{ color: kuma.textMuted }}>
                    Use either upload or a permanent URL (not a blob: URL).
                  </p>
                </div>

                {/* Image upload */}
<div>
  <label
    className="block mb-2 px-2 py-1 rounded"
    style={{
      color: kuma.text,
      backgroundColor: "#fff",
    }}
  >
    Upload cover image
  </label>

  <input
    type="file"
    accept="image/*"
    onChange={(e) => setFile(e.target.files?.[0] || null)}
    className="w-full text-sm px-4 py-3 rounded-lg"
    style={{ color: kuma.text, backgroundColor: "#E5E7EB", }}
  />

  {previewUrl && (
    <div className="mt-3">
      <img
        src={previewUrl}
        alt="Preview"
        className="rounded-lg max-h-48 object-cover"
        style={{
          border: `1px solid ${kuma.border}`,
          background: "#000",
        }}
      />
    </div>
  )}
</div>


{/* Tags */}
<div>
  <label className="block mb-2" style={{ color: kuma.text }}>
    Categories
  </label>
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
            background: active ? kuma.gold : "#E5E7EB", // default gray bg, gold when active
            color: active ? "#000" : kuma.text,
            border: `1px solid ${active ? kuma.gold2 : kuma.border}`,
          }}
        >
          {tag}
        </button>
      );
    })}
  </div>
</div>


                {/* Spotlight */}
                <div>
                  <label className="block mb-2" style={{ color: kuma.text }}>
                    Spotlight placement
                  </label>
                  <select
                    value={spotlightIndex}
                    onChange={(e) => setSpotlightIndex(parseInt(e.target.value))}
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
                </div>

                


              </div>

              {/* RIGHT COLUMN (spans two) */}
              <div className="lg:col-span-2 space-y-6">
                {/* Title */}
                <div>
                  <label className="block mb-2" style={{ color: kuma.text }}>
                    Title
                  </label>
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
                  <label className="block mb-2" style={{ color: kuma.text }}>
                    Subheading
                  </label>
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
                    <label style={{ color: kuma.text }}>Content</label>
                    <span className="text-xs" style={{ color: kuma.textMuted }}>
                      Tip: paste from your editor; formatting supported later
                    </span>
                  </div>

                  {/* Simple editor (textarea). Swap to a rich editor later if you like. */}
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
                    disabled={!canSubmit || submitting}
                    className="px-6 py-3 rounded-lg font-semibold transition-all"
                    style={{
                      background: submitting ? kuma.gold2 : kuma.gold,
                      color: "#000",
                      opacity: !canSubmit || submitting ? 0.7 : 1,
                    }}
                  >
                    {submitting ? "Saving…" : "Publish"}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Footer hint */}
        <div className="max-w-6xl mx-auto mt-6 text-xs" style={{ color: kuma.textMuted }}>
          Slug and tags are auto-normalized. Status is “posted” for admins, “pending” for editors.
        </div>
      </div>
    </section>
  );
}
