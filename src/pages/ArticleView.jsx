<<<<<<< HEAD
// src/pages/ArticleView.jsx
import React, { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { useParams, Link } from "react-router-dom";
import DOMPurify from "dompurify";
import { api } from "../lib/api";

import backgroundImage from "../assets/images/Kuma_Article_Look_and_Feel_leraef.png";
import mainArticle from "../assets/images/main-article.png"; // fallback hero
import article1 from "../assets/images/article-1.png";
import article2 from "../assets/images/article-2.png";
import Footer from "../components/Footer";
import userImage from "../assets/images/Noxy_Image.png";

/* ------------------------ helpers ------------------------ */
const normalize = (data) => {
  if (!data) return data;
  return {
    _id: data._id ?? data.id ?? null, // keep db id for comments
    title: data.title ?? data.name ?? "",
    subheading: data.subheading ?? data.subtitle ?? "",
    content: data.content ?? data.body ?? "",
    imageUrl: data.imageUrl ?? data.image ?? "",
    slug: data.slug ?? data.id ?? data._id ?? "",
    author: data.author ?? data.byline ?? "",
    category: data.category ?? "",
    date: data.date ?? data.publishedAt ?? data.createdAt ?? "",
  };
};

/* ------------------ Backend-powered comments ------------------ */
function CommentBox({ articleId }) {
  const [comments, setComments] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", text: "" });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const loadComments = async () => {
    try {
      const { data } = await api.get(`/kuma-articles/${articleId}/comments`);
      setComments(data || []);
    } catch (e) {
      console.error("Failed to load comments", e);
    }
  };

  useEffect(() => {
    if (articleId && /^[0-9a-fA-F]{24}$/.test(articleId)) {
      loadComments();
    }
  }, [articleId]);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.text.trim()) return;

    setBusy(true);
    setErr("");
    try {
      const { data } = await api.post(`/kuma-articles/${articleId}/comments`, form);
      setComments((prev) => [data, ...prev]); // prepend new comment
      setForm({ name: "", email: "", text: "" });
    } catch (e) {
      setErr("Failed to post comment");
      console.error(e);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold mb-4 text-[#000]">
        Comments ({comments.length})
      </h2>

      <form onSubmit={submit} className="bg-white p-4 rounded-xl shadow-md space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Name"
            className="border border-gray-300 rounded-lg p-2 flex-1"
            value={form.name}
            required
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email (optional)"
            className="border border-gray-300 rounded-lg p-2 flex-1"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <textarea
          placeholder="Write your comment..."
          rows="4"
          className="border border-gray-300 rounded-lg p-2 w-full"
          value={form.text}
          required
          onChange={(e) => setForm({ ...form, text: e.target.value })}
        />
        {err && <div className="text-red-600 text-sm">{err}</div>}
        <button
          type="submit"
          disabled={busy}
          className="bg-[#8ba88f] hover:bg-[#7b977f] text-white px-4 py-2 rounded-lg"
        >
          {busy ? "Posting…" : "Post Comment"}
        </button>
      </form>

      <div className="space-y-3 mb-6 mt-6 max-h-60 overflow-auto">
        {comments.map((c) => (
          <div key={c._id} className="flex gap-3 p-4 rounded-xl">
            <img src={userImage} alt="" className="w-10 h-10 rounded-full bg-white" />
            <div className="bg-white rounded-xl">
              <p className="font-medium text-gray-800 ml-4 mt-2">
                {c.name || "Anonymous"} • {new Date(c.createdAt).toLocaleString()}
              </p>
              <p className="text-sm text-gray-600 ml-4 mr-4 mb-4">{c.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------- main page -------------------------- */
const ArticleView = () => {
  // Supports routes like /articles/:slug OR /articles/:articleId
  const params = useParams();
  const slugOrId = params.slug ?? params.articleId ?? params.id ?? "";
  const [article, setArticle] = useState(null); // null = loading, undefined = not found

  // Scroll to top and load article
=======
import React, { useEffect } from "react"
import {Link } from 'react-router-dom'
import { Menu } from "lucide-react"
import mainArticle from "../assets/images/main-article.png"
import backgroundImage from "../assets/images/Kuma_Article_Look_and_Feel_leraef.png"
import article1 from "../assets/images/article-1.png"
import article2 from "../assets/images/article-2.png"
import Footer from "../components/Footer"
import userImage from '../assets/images/Noxy_Image.png'

const ArticleView = () => {
>>>>>>> origin/Siya-branch
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

<<<<<<< HEAD
  useEffect(() => {
    let cancelled = false;

    const fetchArticle = async () => {
      if (!slugOrId) {
        setArticle(undefined);
        return;
      }
      const isObjectId = /^[0-9a-fA-F]{24}$/.test(slugOrId);

      try {
        const path = isObjectId
          ? `/kuma-articles/by-id/${slugOrId}`
          : `/kuma-articles/slug/${encodeURIComponent(slugOrId)}`;

        const res = await api.get(path);
        if (cancelled) return;

        const normalized = normalize(res.data);

        // If we accessed via ObjectId but article has a friendly slug → normalize URL
        if (isObjectId && normalized.slug && normalized.slug !== slugOrId) {
          const newUrl = `/articles/${normalized.slug}`;
          window.history.replaceState(null, "", newUrl);
        }

        setArticle(normalized);
      } catch (err) {
        console.error("Error fetching article:", err);
        if (!cancelled) setArticle(undefined);
      }
    };

    setArticle(null);
    fetchArticle();
    return () => {
      cancelled = true;
    };
  }, [slugOrId]);

  // Loading
  if (article === null) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center text-gray-600">
        <div className="text-center">Loading article…</div>
      </div>
    );
  }

  // Not found
  if (article === undefined) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center text-gray-600">
        <div className="text-center">
          <p className="text-lg font-medium">Article not found.</p>
          <p className="text-sm">It may have been removed or isn’t published yet.</p>
          <Link
            to="/"
            className="inline-block mt-4 text-xs uppercase border px-4 py-2 hover:bg-black hover:text-white transition"
          >
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const publishedDate =
    article.date &&
    new Date(article.date).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <div
      className="flex flex-col bg-[#f6f6f4] text-gray-800 min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Top nav (colleague’s menu) */}
      <nav className="py-4 px-6 flex justify-between items-center relative">
        <div className="group relative">
=======
  return (
    <div
      className="flex flex-col bg-[#f6f6f4] text-gray-800 min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
    
      <nav className="py-4 px-6 flex justify-between items-center relative">
        <div className="group">
>>>>>>> origin/Siya-branch
          <button className="text-[#fff] hover:text-[#7b977f]">
            <Menu className="w-7 h-7" />
          </button>

<<<<<<< HEAD
          <ul className="hidden group-hover:block bg-white rounded-lg shadow-lg mt-2 right-0 w-48 z-50 absolute">
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">
              <Link to="/">Home</Link>
            </li>
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">
              <Link to="/shop">Shop</Link>
            </li>
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">
              <a href="https://www.cannabiz-africa.com" target="_blank" rel="noreferrer">
                Cannabiz Africa
              </a>
            </li>
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">
              <Link to="/signup">Sign Up</Link>
            </li>
=======
          <ul className="hidden group-hover:block bg-white rounded-lg shadow-lg mt-2 right-0 w-48 z-50">
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer"><Link to='/'>Home</Link></li>
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">Shop</li>
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">Cannabiz Africa</li>
            <li className="px-4 py-2 hover:bg-[#e6efe8] cursor-pointer">Sign Up</li>
>>>>>>> origin/Siya-branch
          </ul>
        </div>
      </nav>

      <div className="flex flex-col-reverse md:flex-row flex-grow m-8">
<<<<<<< HEAD
        {/* Sidebar (colleague’s related blocks) */}
        <aside className="md:w-1/4 w-full bg-[#ffff]/70 p-6 rounded-xl md:rounded-none md:rounded-xl text-center flex flex-col items-center">
          <h3 className="text-[#a59f0e] text-lg font-semibold mb-3 mt-9">
            Related Articles
          </h3>
          <div className="space-y-4 w-[80%] flex flex-col items-center">
            {/* Example related card (replace with real related logic later) */}
            <Link to={`/articles/${article.slug}`} className="w-full">
              <div className="bg-[#717b61] rounded-[2rem] shadow p-3 w-full">
                <img
                  src={article1}
                  alt="related-1"
                  className="rounded-[2rem] mb-2 w-full object-cover"
                />
                <p className="text-sm font-medium text-white text-center">
                  THC-Infused Beverage Drinkers Are Consuming Less Alcohol
                </p>
              </div>
            </Link>
          </div>

          <h3 className="text-[#a59f0e] text-lg font-semibold mt-6 mb-3">
            Related Products
          </h3>
          <div className="space-y-2 w-[80%] flex flex-col items-center">
            <Link to="/membership" className="w-full">
              <div className="bg-[#717b61] rounded-[2rem] shadow p-3 w-full">
                <img
                  src={article2}
                  alt="product-1"
                  className="rounded-[2rem] mb-2 w-full object-cover"
                />
                <p className="text-sm font-medium text-white text-center">
                  Become a Member
                </p>
                <p className="text-sm font-medium text-white text-center">
                  Kuma Private Cannabis Club
                </p>
              </div>
            </Link>
          </div>
        </aside>

        {/* Main content (your dynamic fetch + colleague’s look) */}
        <main className="flex-1 p-8 bg-white/70 rounded-3xl ml-4">
          <article className="max-w-3xl mx-auto">
            <header className="mb-6">
              {/* Category pill if available */}
              {article.category ? (
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-black/80 text-white text-xs tracking-wide uppercase">
                    {article.category}
                  </span>
                </div>
              ) : null}

              <h1 className="text-3xl md:text-4xl font-bold text-[#413b3b]">
                {article.title || "Untitled Article"}
              </h1>
              {article.subheading && (
                <p className="text-lg text-[#a59f0e] font-medium">
                  {article.subheading}
                </p>
              )}
              <div className="mt-2 text-sm text-[#413b3b]">
                {article.author && <span className="font-medium">{article.author}</span>}
                {publishedDate && <p className="italic">{publishedDate}</p>}
=======
        <aside className="md:w-1/4 w-full bg-[#ffff]/70 p-6 rounded-xl md:rounded-none md:rounded-xl text-center flex flex-col items-center">
            <h3 className="text-[#a59f0e] text-lg font-semibold mb-3 mt-9">
                Related Articles
            </h3>
            <div className="space-y-4 w-[80%] flex flex-col items-center">
                <div className="bg-[#717b61] rounded-[2rem] shadow p-3 w-full">
                <img
                    src={article1}
                    alt="related-1"
                    className="rounded-[2rem] mb-2 w-full object-cover"
                />
                <p className="text-sm font-medium text-white text-center">
                    THC-Infused Beverage Drinkers Are Consuming Less Alcohol
                </p>
                </div>
            </div>

            <h3 className="text-[#a59f0e] text-lg font-semibold mt-6 mb-3">
                Related Products
            </h3>
            <div className="space-y-2 w-[80%] flex flex-col items-center">
                <div className="bg-[#717b61] rounded-[2rem] shadow p-3 w-full">
                <img
                    src={article2}
                    alt="product-1"
                    className="rounded-[2rem] mb-2 w-full object-cover"
                />
                <p className="text-sm font-medium text-white text-center">
                    Become a Member
                </p>
                <p className="text-sm font-medium text-white text-center">
                    Kuma Private Cannabis Club
                </p>
                </div>
            </div>
        </aside>


        <main className="flex-1 p-8 bg-white/70 rounded-3xl ml-4">
          <article className="max-w-3xl mx-auto">
            <header className="mb-6">
              <h1 className="text-3xl md:text-4xl font-bold text-[#413b3b]">
                The Science Behind Ego Death
              </h1>
              <p className="text-lg text-[#a59f0e] font-medium">
                Can Cannabis Be a Tool for Self-Growth?
              </p>
              <div className="mt-2 text-sm text-[#413b3b]">
                <span className="font-medium">Noxolo Mhlongo</span>
                <p className="italic">10 October 2025</p>
>>>>>>> origin/Siya-branch
              </div>
            </header>

            <img
<<<<<<< HEAD
              src={article.imageUrl || mainArticle}
              alt={article.title || "article"}
              className="h-80 w-full object-cover mb-6 rounded-xl"
            />

            <section
              className="space-y-6 leading-relaxed text-gray-700"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(article.content || "", {
                  FORBID_ATTR: ["style"],
                }),
              }}
            />

            {/* Backend-powered comments (yours) */}
            {article._id && <CommentBox articleId={article._id} />}
=======
              src={mainArticle}
              alt="article"
              className="h-80 w-full object-cover mb-6"
            />

            <section className="space-y-6 leading-relaxed text-gray-700">
              <p>
              A couple of years ago, after a ‘heated debate’ with my partner, something dawned on me. 
I turned to him and said, “Have you noticed that we resolve conflicts better after a joint?” 
He smiled and nodded. I started asking myself, 'Why is that?' I could’ve just googled it, but I chose to speak to a close friend who happens to be the co-founder of a learning institution that focuses primarily on cannabis education. After a hearty chuckle, he enthusiastically said, “Well, that’s because your ego is suppressed when you’re in a psychoactive state.” He then went on to say, “Wait until you experience an ego death.”
              </p>
              <p>
              An 'ego death' is a term that originated from the work of psychologist and author P.G. Stanwood. He used this term to describe a psychological state of a person where their sense of self-identity completely dissolves. The term was made popular by Timothy Leary, a Harvard psychologist who wrote about and advocated for psychedelics in the 60s. I started learning and reading about the Ego in grade eleven after being introduced to Eckhart Tolle on The Oprah Show. He had just launched his new book, A New Earth, and if you are a fan of Oprah, you’ll remember that A New Earth was selected that year for Oprah’s Book Club.
              </p>
              <p>
              He described the ego as the mind-made self, a false identity constructed from thoughts, emotions, and personal
history that keeps us from living in the present moment. He explained that it is a collection of mental and
emotional patterns, such as a need to be right or a constant stream of inner monologue, that creates a sense of
separation and leads to suffering. 

We live with this mind-made self every day, and it causes a lot of unnecessary havoc in our lives, especially where
our friendships, family relationships, and romantic relationships are concerned
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-semibold mb-4 text-[#000]">comments ()</h2>

              <div className="space-y-3 mb-6 max-h-60 overflow-hidden relative">
                <div className="animate-scroll-up space-y-3">
                  {[
                    {
                      name: "Thabo M.",
                      text: "Fascinating read! I never thought about cannabis this way.",
                      img: userImage,
                    },
                    {
                      name: "Lerato P.",
                      text: "Very insightful. The connection between ego and consciousness is deep.",
                      img: userImage,
                    },
                    {
                      name: "Sam K.",
                      text: "Would love to read more on this topic. Keep sharing!",
                      img: userImage,
                    },
                  ].map((comment, index) => (
                    <div
                      key={index}
                      className="flex gap-3 p-4 rounded-xl"
                    >
                      <img
                        src={comment.img}
                        alt={comment.name}
                        className="w-10 h-10 rounded-full bg-white"
                      />
                      <div className="bg-white rounded-xl">
                        <p className="font-medium text-gray-800 ml-4 mt-2">{comment.name}</p>
                        <p className="text-sm text-gray-600 ml-4 mr-4 mb-4">{comment.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <form className="bg-white p-4 rounded-xl shadow-md space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="Name"
                    className="border border-gray-300 rounded-lg p-2 flex-1"
                  />
                  <input
                    type="email"
                    placeholder="Email (optional)"
                    className="border border-gray-300 rounded-lg p-2 flex-1"
                  />
                </div>
                <textarea
                  placeholder="Write your comment..."
                  rows="4"
                  className="border border-gray-300 rounded-lg p-2 w-full"
                ></textarea>
                <button
                  type="submit"
                  className="border border-[#a59f0e] hover:bg-[#7b977f] text-[#a59f0e] px-4 py-2 rounded-lg"
                >
                  Post Comment
                </button>
              </form>
            </section>
>>>>>>> origin/Siya-branch
          </article>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default ArticleView;
