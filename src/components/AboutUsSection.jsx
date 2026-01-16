// src/sections/AboutUsSection.jsx
import { useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";
import { ArrowRight, Play, Download, Mail, IdCard, Eye, Palette } from "lucide-react";

import aboutImage1 from "../assets/images/my-life.png";
import aboutImage2 from "../assets/images/lydia-hero2.jpg";
import aboutImage3 from "../assets/images/IMG-20251108-WA0015.jpg";
import aboutImage4 from "../assets/images/IMG-20251108-WA0012.jpg";
import aboutImage5 from "../assets/images/IMG-20251108-WA0019.jpg";

const AboutUsSection = () => {
  const slides = [
    { type: "image", src: aboutImage1, alt: "Production still: intimate portrait" },
    { type: "image", src: aboutImage2, alt: "Director portrait in soft light" },
    { type: "image", src: aboutImage3, alt: "On-set moment with crew" },
    { type: "image", src: aboutImage4, alt: "Framed composition in golden hour" },
    { type: "image", src: aboutImage5, alt: "Close-up texture and detail" },
  ];

  const [current, setCurrent] = useState(0);
  const [bgColor, setBgColor] = useState("");

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, [slides.length]);

  const colRight = {
    hidden: { opacity: 0, x: 24 },
    show:   { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };
  const colLeft = {
    hidden: { opacity: 0, scale: 0.98, y: 16 },
    show:   { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };
  const staggerWrap = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
  const cardItem = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } } };

    const scrollToId = (id) => (e) => {
  e.preventDefault();
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    // optional: keep the URL hash in sync without a jump
    history.replaceState(null, "", `#${id}`);
  }
};

  return (
    <section
      id="about"
      aria-label="About the Director"
      className="relative w-full min-h-[80dvh] md:min-h-[calc(100dvh-9rem)] bg-ivory overflow-hidden"
    >
      <div className="mx-auto grid h-full w-full max-w-8xl grid-cols-1 md:grid-cols-12">
        {/* LEFT: slider */}
        <Motion.div
          variants={colLeft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          className="relative h-[42dvh] sm:h-[52dvh] md:h-[calc(100dvh-9rem)] overflow-hidden bg-mauve/10 flex items-center justify-center md:col-span-4"
        >
          <div
            className="flex h-full w-full transition-transform duration-1000 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)`, width: `${slides.length * 100}%` }}
            aria-live="polite"
          >
            {slides.map((slide, i) => (
              <div key={i} className="w-full h-full shrink-0 flex items-center justify-center">
                {slide.type === "image" ? (
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="w-full h-full object-cover transition-all duration-700 ease-in-out will-change-transform"
                    draggable="false"
                  />
                ) : (
                  <video
                    src={slide.src}
                    className="w-full h-full object-cover transition-all duration-700 ease-in-out"
                    muted
                    playsInline
                    loop
                    autoPlay
                  />
                )}
              </div>
            ))}
          </div>

          {/* pager dots */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setCurrent(i)}
                className={`h-2 w-2 rounded-full transition ${current === i ? "bg-charcoal" : "bg-charcoal/30"}`}
              />
            ))}
          </div>
        </Motion.div>

        {/* RIGHT: content */}
        <Motion.div
          variants={colRight}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="flex items-stretch md:items-center justify-center px-4 py-8 md:px-8 md:py-8 bg-charcoal text-white md:col-span-8"
        >
          {/* make the interior scroll when space is tight */}
          <div className="w-full max-h-[calc(100dvh-9rem)] overflow-y-auto">
            <Motion.div
              variants={staggerWrap}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="w-full max-w-4xl space-y-8 mx-auto"
            >
              {/* Header */}
              <Motion.div variants={cardItem}>
                <h3 className="uppercase font-serif tracking-[0.2em] text-sm text-white mb-2">
                  About The Director
                </h3>
                <p className="mt-4 font-sans text-base leading-relaxed text-white">
                  I direct stories that seek emotional truth such as the quiet storms within human
                  relationships. My practice blends psychological realism with visual poetry: frames
                  composed with purpose, performances shaped with empathy, and images that live on in
                  memory. Below is a concise overview of my materials.
                </p>
              </Motion.div>

              {/* Row: Reel + Brand Color Scheme */}
              <div className="flex flex-col md:flex-row gap-6">
                {/* Reel block */}
                <Motion.div variants={cardItem} className="flex-1 rounded-2xl border border-mauve/30 bg-white/5 p-5">
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 mt-1">
                      <Play className="h-5 w-5 text-gold" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold font-serif text-white">Director’s Reel</h4>
                      <p className="text-sm font-sans mt-1 text-white/90">
                        Two dramatic sequences anchored in character and objective that are crafted with visual
                        precision, emotional depth, and deliberate pacing. Sound supports; the image leads.
                      </p>
                      <div className="mt-4 flex flex-row flex-wrap gap-4 font-serif">
                        <a
                          href="#reel-one"
                          onClick={scrollToId("reel-one")} 
                          className="inline-flex items-center gap-2 rounded-full border border-mauve px-5 py-2 text-sm text-white hover:bg-mauve hover:text-black transition focus:outline-none focus:ring-2 ring-gold"
                        >
                          <Play className="h-4 w-4" />
                          Watch Reel&nbsp;1
                        </a>
                        <a
                          href="#reel-two"
                          onClick={scrollToId("reel-two")} 
                          className="inline-flex items-center gap-2 rounded-full border border-mauve px-5 py-2 text-sm text-white hover:bg-mauve hover:text-black transition focus:outline-none focus:ring-2 ring-gold"
                        >
                          <Play className="h-4 w-4" />
                          Watch Reel&nbsp;2
                        </a>
                      </div>
                    </div>
                  </div>
                </Motion.div>

                {/* Brand Color Scheme */}
                <Motion.div
                  variants={cardItem}
                  className={`flex-1 rounded-2xl border border-mauve/30 p-5 transition-colors duration-300 ${
                    bgColor || "bg-white/5"
                  } ${bgColor === "bg-ivory" ? "text-charcoal" : "text-white"}`}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Palette className="h-5 w-5 text-gold" />
                    <h4 className="font-semibold font-serif">Brand Colour Scheme</h4>
                  </div>
                  <div className="flex justify-between items-center gap-4 py-3">
                    {[
                      { name: "charcoal", class: "bg-charcoal" },
                      { name: "ivory", class: "bg-ivory" },
                      { name: "mauve", class: "bg-mauve" },
                      { name: "gold", class: "bg-gold" },
                      { name: "sage", class: "bg-sage" },
                    ].map((c) => (
                      <div
                        key={c.name}
                        className={`${c.class} h-10 w-10 rounded-full border border-white/10 shadow-sm cursor-pointer`}
                        onMouseEnter={() => setBgColor(c.class)}
                        onMouseLeave={() => setBgColor("")}
                      />
                    ))}
                  </div>
                  <div className="mt-5 font-serif">
                    <a
                      href="#brand-scheme"
                      onClick={scrollToId("brand-scheme")} 
                      className={`inline-flex items-center justify-center gap-2 rounded-full border border-mauve px-5 py-2 text-sm transition focus:outline-none focus:ring-2 ring-gold ${
                        bgColor === "bg-ivory"
                          ? "text-charcoal hover:bg-mauve hover:text-charcoal"
                          : "text-white hover:bg-mauve hover:text-black"
                      }`}
                    >
                      <Eye className="h-4 w-4" />
                      View Scheme
                    </a>
                  </div>
                </Motion.div>
              </div>

              {/* CV + Business Card */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                <Motion.div variants={cardItem} className="rounded-2xl border border-mauve/30 bg-white/5 p-5 flex flex-col justify-between">
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 mt-1">
                      <Download className="h-5 w-5 text-gold" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold font-serif text-white">Comprehensive CV / Résumé</h4>
<ul className="mt-2 text-sm space-y-1 list-disc ml-4 text-white font-sans">
  <li>
    A filmmaker shaped by curiosity and an instinct in crafting emotionally rich stories
    that explore truth, identity, and human connection.
  </li>
  <li>
    Directing, writing, and production design experience with strong visual and narrative intent.
  </li>
  <li>
    Skilled in creative leadership, storytelling, and collaborative world building for film and performance.
  </li>
  <li>
    Dedicated to cinematic authenticity, emotional resonance, and artistic growth.
  </li>
</ul>

                      <div className="mt-3 flex flex-wrap gap-3 font-serif">
                        <a
                          href="#resume"
                          onClick={scrollToId("resume")} 
                          className="inline-flex items-center gap-2 rounded-full border border-mauve px-4 py-2 text-sm text-ivory hover:bg-mauve hover:text-black transition focus:outline-none focus:ring-2 ring-gold"
                        >
                          <Eye className="h-4 w-4" />
                          View Resume
                        </a>
                        <a
                          href="/assets/docs/Lydia-Director-CV.pdf"
                          className="inline-flex items-center gap-2 rounded-full border border-mauve px-4 py-2 text-sm text-ivory hover:bg-mauve hover:text-black transition focus:outline-none focus:ring-2 ring-gold"
                          download
                        >
                          <Download className="h-4 w-4" />
                          Download CV (PDF)
                        </a>
                      </div>
                    </div>
                  </div>
                </Motion.div>

                <Motion.div variants={cardItem} className="rounded-2xl border border-mauve/30 bg-white/5 p-5 flex flex-col justify-between">
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 mt-1">
                      <IdCard className="h-5 w-5 text-gold" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold font-serif text-white">Director’s Business Card</h4>
                      <p className="text-sm mt-1 text-white font-sans">
                        Deep Charcoal front with Cinematic Gold nameplate; “Film Director” in Muted
                        Mauve. Back carries minimal icons in Ivory, with optional line: <em>“Stories
                        that linger beyond the final frame.”</em>
                      </p>
                      <div className="mt-auto pt-4 flex flex-wrap gap-3 font-serif">
                        <a
                          href="#business-card"
                          onClick={scrollToId("business-card")} 
                          className="inline-flex items-center gap-2 rounded-full border border-mauve px-4 py-2 text-sm text-white hover:bg-mauve hover:text-black transition focus:outline-none focus:ring-2 ring-gold"
                        >
                          <Eye className="h-4 w-4" />
                          View Card
                        </a>
                        <a
                          href="mailto:lydiakipag@gmail.com"
                          className="inline-flex items-center gap-2 rounded-full border border-mauve px-4 py-2 text-sm text-white hover:bg-mauve hover:text-black transition focus:outline-none focus:ring-2 ring-gold"
                        >
                          <Mail className="h-4 w-4" />
                          Email Me
                        </a>
                      </div>
                    </div>
                  </div>
                </Motion.div>
              </div>

              <Motion.div
                variants={cardItem}
                className="pt-2 flex flex-col items-center text-white text-[11px] tracking-[0.18em]"
              >
                <p>SCROLL TO SEE MY LATEST WORK</p>
                <div className="mt-3 border border-mauve rounded-full p-1 animate-bounce">
                  <ArrowRight className="w-4 h-4 rotate-90 text-mauve" />
                </div>
              </Motion.div>
            </Motion.div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default AboutUsSection;
