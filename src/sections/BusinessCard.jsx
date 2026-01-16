// src/sections/BusinessCard.jsx
import { useEffect, useRef, useState } from "react";
import { motion as Motion, useInView } from "framer-motion";
import { Download, Mail, Phone, Globe, Instagram } from "lucide-react";
import * as htmlToImage from "html-to-image";
import { jsPDF } from "jspdf";

const CARD_W = 420;
const CARD_H = 240;

const BusinessCard = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.5 });

  // Track viewport ≥ 1024px (Tailwind's lg breakpoint)
  const [isLarge, setIsLarge] = useState(
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 1024px)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handle = () => setIsLarge(mq.matches);
    handle();
    mq.addEventListener?.("change", handle);
    return () => mq.removeEventListener?.("change", handle);
  }, []);

  // Desktop reveal state; mobile/tablet shows both immediately
  const [split, setSplit] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (!isLarge) {
      setSplit(true); // show both immediately on sm/md
      return;
    }
    const t = setTimeout(() => setSplit(true), 4000); // keep the cool reveal on lg+
    return () => clearTimeout(t);
  }, [inView, isLarge]);

  const frontRef = useRef(null);
  const backRef  = useRef(null);

  const downloadDataUrl = (dataUrl, filename) => {
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = filename;
    a.click();
  };

  const exportPNGs = async () => {
    const opts = {
      pixelRatio: 3,
      cacheBust: true,
      style: { transform: "none", filter: "none" },
      backgroundColor: "#0B0B0B",
    };
    const frontPng = await htmlToImage.toPng(frontRef.current, opts);
    const backPng  = await htmlToImage.toPng(backRef.current,  opts);
    downloadDataUrl(frontPng, "Lydia-Kipa-Card-Front.png");
    downloadDataUrl(backPng,  "Lydia-Kipa-Card-Back.png");
  };

  const exportPDF = async () => {
    const opts = {
      pixelRatio: 3,
      cacheBust: true,
      style: { transform: "none", filter: "none" },
      backgroundColor: "#0B0B0B",
    };
    const frontPng = await htmlToImage.toPng(frontRef.current, opts);
    const backPng  = await htmlToImage.toPng(backRef.current,  opts);

    const pdf = new jsPDF({ unit: "mm", format: "a4" });
    const marginX = 20;
    const marginY = 20;
    const cardWmm = 85;
    const cardHmm = 55;
    const gapY = 15;

    pdf.addImage(frontPng, "PNG", marginX, marginY, cardWmm, cardHmm);
    pdf.addImage(backPng,  "PNG", marginX, marginY + cardHmm + gapY, cardWmm, cardHmm);
    pdf.save("Lydia-Kipa-BusinessCards.pdf");
  };

  // Animation offsets only for desktop
  const frontX = isLarge && split ? -140 : 0;
  const backX  = isLarge && split ? 140 : 0;

  return (
    <section
      ref={sectionRef}
      id="business-card"
      className="relative w-full py-24 bg-ivory text-charcoal overflow-hidden"
      aria-label="Business Card Preview"
    >
      {/* Ambient cinematic glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-mauve/15 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-serif font-semibold tracking-tight">
            Director’s Business Card
          </h2>
          <p className="mt-4 max-w-3xl mx-auto font-sans text-charcoal/80">
            Elegant minimalism with a cinematic mood. Deep Charcoal base, name in Gold, role in Muted
            Mauve, and subtle Ivory details.
          </p>
        </div>

        {/* Stage */}
        <div className="relative mx-auto max-w-[900px] min-h-[300px]">
          {/* ground shadow */}
          <div className="absolute inset-x-12 -bottom-6 h-24 blur-2xl bg-black/5 rounded-full" />

          {/* FRONT CARD */}
          <Motion.div
            initial={{ opacity: isLarge ? 0 : 1, y: isLarge ? 30 : 0, x: 0, scale: isLarge ? 0.98 : 1 }}
            animate={{
              opacity: inView ? 1 : 0,
              y: inView ? 0 : 30,
              x: frontX,
              scale: split ? 1 : 0.98,
            }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className={`relative mx-auto ${isLarge ? "" : "mb-6"} w-[350px] sm:w-[340px] md:w-[380px] lg:w-[420px] h-60`}

            style={{
              position: "relative",
            }}
            aria-label="Business Card Front"
          >
            <div
              ref={frontRef}
              className="absolute inset-0 rounded-2xl bg-charcoal text-ivory border border-ivory/10 shadow-soft"
            >
              <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(60%_60%_at_80%_20%,rgba(212,175,55,0.16),transparent_60%)]" />
              <div className="h-full w-full p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="h-2 w-20 rounded-full bg-gold/70" />
                  <span className="text-[11px] tracking-[0.2em] uppercase text-ivory/60 font-sans">
                    Film Director
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-3xl sm:text-4xl font-semibold leading-none">
                    <span className="text-gold">LYDIA</span> KIPA
                  </h3>
                  <p className="mt-2 font-serif text-mauve">Director</p>
                  <p className="mt-3 font-sans text-sm text-ivory/80 italic">
                    “Stories that linger beyond the final frame.”
                  </p>
                </div>

                <div className="flex items-center gap-3 text-[11px] tracking-widest">
                  <span className="text-ivory/60">VISUAL POETRY</span>
                  <span className="text-ivory/30">|</span>
                  <span className="text-ivory/60">AUTHENTICITY</span>
                  <span className="text-ivory/30">|</span>
                  <span className="text-ivory/60">EMOTIONAL DEPTH</span>
                </div>
              </div>
            </div>
          </Motion.div>

          {/* BACK CARD */}
          <Motion.div
            initial={{ opacity: isLarge ? 0 : 1, y: isLarge ? 30 : 0, x: 0, scale: isLarge ? 0.98 : 1 }}
            animate={{
              opacity: split ? 1 : isLarge ? 0 : 1,
              y: split ? 0 : isLarge ? 30 : 0,
              x: backX,
              scale: split ? 1 : 0.98,
            }}
            transition={{ duration: 0.7, ease: "easeOut" }}
className={`relative mx-auto ${isLarge ? "" : "mt-6"} w-[350px] sm:w-[340px] md:w-[380px] lg:w-[420px] h-60`}
style={
  isLarge
    ? {
        position: "absolute",
        left: "50%",
        top: 0,
        transform: "translateX(-50%)",
      }
    : {
        position: "relative",
        transform: "none",
      }
}

            aria-label="Business Card Back"
          >
            <div
              ref={backRef}
              className="absolute inset-0 rounded-2xl bg-charcoal text-ivory border border-ivory/10 shadow-soft"
            >
              <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(65%_65%_at_70%_20%,rgba(255,255,255,0.08),transparent_55%)]" />
              <div className="h-full w-full p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="h-2 w-14 rounded-full bg-gold/70" />
                  <span className="text-[11px] tracking-[0.2em] uppercase text-ivory/60 font-sans">
                    Contact
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-gold" />
                    <a href="mailto:lydiakipag@gmail.com" className="font-sans text-sm hover:underline">
                      lydiakipag@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gold" />
                    <a href="tel:+27843026426" className="font-sans text-sm hover:underline">
                      +27 84 302 6426
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="h-4 w-4 text-gold" />
                    <a href="https://lydiafilms.com" className="font-sans text-sm hover:underline" target="_blank" rel="noreferrer">
                      lydiafilms.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Instagram className="h-4 w-4 text-gold" />
                    <a href="https://instagram.com/lydia.kipa" className="font-sans text-sm hover:underline" target="_blank" rel="noreferrer">
                      @lydia.kipa
                    </a>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[11px] tracking-[0.2em] uppercase text-ivory/70 font-sans">
                    Based in South Africa
                  </span>
                  <div className="h-2 w-24 rounded-full bg-mauve/60" />
                </div>
              </div>
            </div>
          </Motion.div>
        </div>

        {/* Actions */}
        <div className="mt-12 flex items-center justify-center gap-4 flex-wrap">
          <button
            onClick={exportPNGs}
            className="inline-flex items-center gap-2 rounded-full border border-mauve px-5 py-2.5 text-sm font-sans text-charcoal bg-white/70 backdrop-blur hover:bg-mauve hover:text-charcoal transition focus:outline-none focus:ring-2 ring-gold"
          >
            <Download className="h-4 w-4" /> Download PNGs
          </button>

          <button
            onClick={exportPDF}
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-5 py-2.5 text-sm font-sans text-ivory bg-charcoal hover:opacity-90 transition focus:outline-none focus:ring-2 ring-gold"
          >
            <Download className="h-4 w-4" /> Download PDF (both)
          </button>
        </div>
      </div>
    </section>
  );
};

export default BusinessCard;
