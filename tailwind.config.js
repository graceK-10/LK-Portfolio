// tailwind.config.js (v4-friendly)
export default {
  theme: {
    extend: {
      colors: {
        // map Tailwind utilities to your CSS variables
        charcoal: "var(--color-charcoal)",
        mauve: "var(--color-mauve)",
        ivory: "var(--color-ivory)",
        white: "var(--color-white)",
        gold: "var(--color-gold)",
        sage: "var(--color-sage)",
      },
      fontFamily: {
        // let Tailwind's font classes point at your tokens
        serif: "var(--font-serif)",
        sans: "var(--font-sans)",
        // convenient aliases if you want explicit classnames
        cmu: ["CMUSerifRoman", "Merriweather", "serif"],
        sansAlt: ["Open Sans", "ui-sans-serif", "system-ui"],
      },
      borderRadius: {
        xl: "var(--radius-xl)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
      },
    },
  },

  // helpful if any classes are built from data or loops
  safelist: [
    // backgrounds
    "bg-charcoal", "bg-mauve", "bg-ivory", "bg-gold", "bg-sage",
    // text
    "text-charcoal", "text-mauve", "text-ivory", "text-gold", "text-sage",
    // borders
    "border-charcoal", "border-mauve", "border-ivory", "border-gold", "border-sage",
  ],

  // no "content" needed in v4
  plugins: [],
};
