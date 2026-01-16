// src/sections/BrandSchemeBanner.jsx
import React, { useState } from "react";
import { motion as Motion } from "framer-motion";

const BrandSchemeBanner = () => {
  const [hover, setHover] = useState(null); // { key, hex } | null

  const palette = [
        {
      key: "ivory",
      hex: "#F9F6F2",
      label: "Soft Ivory",
      usage: "60%",
      meaning:
        "Ivory is peace presence and clarity. It reminds me that even within chaos or psychological tension there is always a human heartbeat at the centre of every story. Ivory balances the darker tones of my palette just like I balance emotional weight with empathy and warmth in my directing. It speaks to simplicity and truth and to the clean grounded visuals that let performance and emotion breathe.",
    },
    {
      key: "charcoal",
      hex: "#2E2E2E",
      label: "Deep Charcoal",
      usage: "25%",
      meaning:
        "Charcoal represents grounding and truth for me. It feels steady mature and present which reflects how I approach directing. I like sitting in emotional honesty and complexity and charcoal mirrors that inner stillness and strength. It holds weight without needing to be loud which is how I want my work to communicate. It reminds me to stay rooted in craft discipline and authenticity even when exploring intense themes or ambitious ideas.",
    },
    {
      key: "mauve",
      hex: "#C7A0A8",
      label: "Muted Mauve",
      usage: "10%",
      meaning:
        "Mauve feels emotional and intuitive for me. It carries softness but also depth and mystery which reflects the tone of the stories I gravitate toward. My films often explore love grief inner conflict and identity and mauve sits perfectly between vulnerability and elegance. It speaks to the feminine emotional intelligence I bring into my directing practice and reminds me that tenderness can be powerful.",
    },
    {
      key: "gold",
      hex: "#D4AF37",
      label: "Cinematic Gold",
      usage: "5%",
      meaning:
        "Gold represents purpose and ambition to me. It reflects the level of excellence I aim for and the value I place on storytelling as an art form. It is inspired by the feeling of looking at beautiful light on set or a film frame that just feels timeless and intentional. Gold speaks to faith and vision and my belief that my work has a place in the industry. It feels like legacy and aspiration and the promise of growth.",
    },
    {
      key: "sage",
      hex: "#B8C1A9",
      label: "Sage Green",
      usage: "—",
      meaning:
        "Sage embodies intuition calmness and emotional grounding. It reminds me of growth and healing and the way characters evolve and confront themselves in my films. Sage reflects balance and wisdom and connects to nature and stillness which I often return to for clarity and creative energy. It represents softness that carries strength and the quiet resilience I bring into my creative journey.",
    },
  ];

  // Background colour: default ivory, otherwise hovered swatch hex
  const bgStyle = { backgroundColor: hover?.hex ?? "var(--color-ivory)" };

  // Text colour logic
  const isCharcoalBG = hover?.key === "charcoal";
  const isGoldBG = hover?.key === "gold";
  const isMauveBG = hover?.key === "mauve";
  const isSageBG = hover?.key === "sage";

  const isDarkishBG = isCharcoalBG || isMauveBG || isSageBG;

  const headingTextClass = isDarkishBG ? "text-white" : "text-charcoal";
  const bodyTextClass = isDarkishBG ? "text-white/90" : "text-charcoal/90";
  const subtleTextClass = isDarkishBG ? "text-white/80" : "text-charcoal/80";

  // Gold accent text flips to charcoal when gold is the background
  const goldAccentClass =
    isGoldBG || isMauveBG || isSageBG ? "text-charcoal" : "text-gold";

  return (
    <section
      id="brand-scheme"
      data-bg={hover?.key ?? "default"}
      aria-label="Brand Colour Scheme"
      className="relative w-full overflow-hidden py-24 transition-colors duration-300"
      style={bgStyle}
    >
      {/* Ambient overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.04),transparent_65%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-8xl px-6 md:px-12">
        {/* Heading */}
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2
            className={`text-4xl sm:text-5xl font-serif font-semibold mb-5 ${headingTextClass}`}
          >
            The Visual Language of Lydia&nbsp;Kipa
          </h2>
          <p
            className={`max-w-6xl mx-auto text-base sm:text-lg leading-relaxed mb-16 font-sans ${bodyTextClass}`}
          >
            My visual language is calm intimate and emotionally grounded. I use charcoal and cinematic gold for strength and intention and mauve soft ivory and sage green to hold softness clarity and warmth. Together these colours create a website and brand space that feels cinematic reflective and welcoming while staying true to the emotional depth I bring to my storytelling.
          </p>
        </Motion.div>

        {/* Circle swatches */}
        <Motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-10 mb-16"
        >
          {palette.map((c, i) => (
            <Motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="flex flex-col items-center text-center max-w-[260px]"
              onMouseEnter={() => setHover({ key: c.key, hex: c.hex })}
              onMouseLeave={() => setHover(null)}
            >
              <div
                className="h-24 w-24 rounded-full shadow-lg border border-black/10"
                style={{ backgroundColor: c.hex }}
                aria-label={`${c.label} swatch`}
              />
              {/* Smaller title */}
              <h4
                className={`mt-4 font-serif font-semibold text-sm sm:text-base ${headingTextClass}`}
              >
                {c.label}
              </h4>
              {/* Smaller meaning paragraph */}
              <p
                className={`text-xs sm:text-sm font-sans leading-snug mt-1 ${bodyTextClass}`}
              >
                {c.meaning}
              </p>
              <span
                className={`mt-3 text-[10px] tracking-wider uppercase font-medium ${goldAccentClass}`}
              >
                {c.usage}
              </span>
            </Motion.div>
          ))}
        </Motion.div>

        {/* Usage legend / quote */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div
            className={`flex flex-wrap justify-center gap-3 text-xs sm:text-sm mb-6 ${subtleTextClass}`}
          >
            <span className="rounded-full border border-black/10 px-4 py-1.5">
              60% Soft Ivory
            </span>
            <span className="rounded-full border border-black/10 px-4 py-1.5">
              25% Deep Charcoal
            </span>
            <span className="rounded-full border border-black/10 px-4 py-1.5">
              10% Muted Mauve
            </span>
            <span className="rounded-full border border-black/10 px-4 py-1.5">
              5% Cinematic Gold
            </span>
            <span className="rounded-full border border-black/10 px-4 py-1.5">
              + Sage
            </span>
          </div>

          <p
            className={`italic max-w-3xl mx-auto leading-relaxed text-xs sm:text-sm ${subtleTextClass}`}
          >
            “Charcoal reflects psychological depth; Mauve carries warmth and
            vulnerability; Ivory brings clarity; Gold signifies artistic
            excellence; and Sage whispers authenticity in the details.”
          </p>
        </Motion.div>
      </div>
    </section>
  );
};

export default BrandSchemeBanner;
