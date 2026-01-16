// src/components/Hero.jsx
import { motion as Motion } from "framer-motion";
import heroImg from "../assets/images/lydia-hero3.jpg";

const Hero = () => {
  const leftVariants = {
    hidden: { opacity: 0, x: -40 },
    show:   { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 40 },
    show:   { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.15 } },
  };

  const portraitVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    show:   { opacity: 1, scale: 1, transition: { duration: 0.9, ease: "easeOut", delay: 0.2 } },
  };

  const buttonsContainer = { show: { transition: { delayChildren: 1.6, staggerChildren: 0.12 } } };
  const buttonItem = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };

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
      id="home"
      className="
        relative isolate h-[85vh] min-h-[520px] w-full overflow-hidden
        bg-[linear-gradient(to_bottom,#2E2E2E_0%,#2E2E2E_52%,#F9F6F2_52%,#F9F6F2_100%)]
        sm:bg-[linear-gradient(to_right,#2E2E2E_0%,#2E2E2E_52%,#F9F6F2_52%,#F9F6F2_100%)]
      "
      aria-label="Hero"
    >
      <div className="pointer-events-none absolute inset-0 mask-[linear-gradient(to_bottom,black,transparent_85%)]" />

      {/* Content grid: rows on mobile, cols on sm+ */}
      <div className="absolute inset-0 z-10">
        <div className="mx-auto h-full max-w-8xl px-6 md:px-12">
          <div className="
              grid h-full items-center
              grid-rows-2 sm:grid-rows-1 sm:grid-cols-12
              gap-y-6 sm:gap-y-0
            "
          >
            {/* Top on mobile / Left on desktop */}
            <div className="row-span-1 sm:col-span-5 flex items-center justify-center sm:justify-start text-center sm:text-left">
              <Motion.div variants={leftVariants} initial="hidden" animate="show">
                <h1 className="text-3xl sm:text-4xl lg:text-6xl leading-[1.02] font-serif text-white">
                  LYDIA KIPA
                </h1>
                <p className="mt-3 sm:mt-4 max-w-md text-sm sm:text-base text-white font-sans mx-auto sm:mx-0">
                  I tell stories that uncover hidden truths beneath the surface.
                </p>

                {/* Buttons hidden on mobile */}
                <Motion.div
                  className="mt-6 sm:mt-8 hidden sm:flex flex-wrap gap-3 font-serif"
                  style={{ pointerEvents: "auto" }}
                  variants={buttonsContainer}
                  initial="hidden"
                  animate="show"
                >
                  <Motion.a
                    variants={buttonItem}
                    href="#reel-one"
                    onClick={scrollToId("reel-one")} 
                    className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-medium bg-gold text-black hover:opacity-90 transition focus:outline-none focus:ring-2 focus:ring-gold/60"
                  >
                    Watch Reel
                  </Motion.a>
                  <Motion.a
                    variants={buttonItem}
                    href="#business-card"
                    onClick={scrollToId("business-card")} 
                    className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-medium border border-mauve text-white hover:bg-mauve/10 transition focus:outline-none focus:ring-2 focus:ring-mauve/60"
                  >
                    Get in Touch
                  </Motion.a>
                </Motion.div>
              </Motion.div>
            </div>

            {/* Spacer for desktop only */}
            <div className="hidden sm:block sm:col-span-2" />

            {/* Bottom on mobile / Right on desktop */}
            <div className="row-span-1 sm:col-span-5 flex items-center justify-center sm:justify-end">
              <Motion.h2
                variants={rightVariants}
                initial="hidden"
                animate="show"
                className="text-2xl sm:text-4xl lg:text-6xl leading-[1.02] font-serif text-charcoal text-center sm:text-right"
              >
                DIRECTOR & <br className="hidden sm:block" />
                VISUAL STORYTELLER
              </Motion.h2>
            </div>
          </div>
        </div>
      </div>

      {/* Center portrait */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <Motion.div
          variants={portraitVariants}
          initial="hidden"
          animate="show"
          className="
            relative rounded-full overflow-hidden
            w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80
            shadow-2xl ring-2 ring-white/70
          "
          style={{ clipPath: "circle(50% at 50% 50%)" }}
          aria-hidden="true"
        >
          <img src={heroImg} alt="Portrait of Lydia Kipa" className="h-full w-full object-cover" draggable="false" />
          <div className="absolute inset-0 bg-black/10 mask-[radial-gradient(white,transparent_70%)]" />
        </Motion.div>
      </div>

      {/* Footer strip */}
      <div className="absolute left-0 right-0 bottom-6">
        <div className="mx-auto flex max-w-8xl flex-col sm:flex-row items-center sm:items-baseline justify-between gap-2 sm:gap-6 px-6 md:px-12 text-[10px] sm:text-[11px] tracking-[0.18em]">
          <span className="text-white text-center sm:text-left">
            VISUAL POETRY • AUTHENTICITY • EMOTIONAL DEPTH
          </span>
          <span className="text-black text-center sm:text-right">BASED IN SOUTH AFRICA</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
