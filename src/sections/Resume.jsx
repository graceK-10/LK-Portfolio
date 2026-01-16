// src/sections/Resume.jsx
import React, { useRef, useState, useEffect } from "react";
import { motion as Motion, useInView } from "framer-motion";
import * as htmlToImage from "html-to-image";
import { jsPDF } from "jspdf";
import { Download } from "lucide-react";

/* -------------------- Motion variants -------------------- */
const container = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", when: "beforeChildren", staggerChildren: 0.08 },
  },
};
const item = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const cardHover = { whileHover: { y: -4, scale: 1.01 }, transition: { type: "spring", stiffness: 220, damping: 18 } };

/* -------------------- Helpers -------------------- */
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const withTimeout = (p, ms) => Promise.race([p, wait(ms)]);

const Resume = () => {
  /* -------------------- Refs & State -------------------- */
  const exportWrapRef = useRef(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [ready, setReady] = useState(false);

  /* -------------------- Ready gate (max 10s) -------------------- */
  useEffect(() => {
    if (!inView) return;
    let cancelled = false;
    (async () => {
      try {
        const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
        const imgPromises = Array.from(
          (exportWrapRef.current || document).querySelectorAll("img")
        ).map((img) => img.decode?.().catch(() => {}));
        await withTimeout(Promise.all([fontsReady, ...imgPromises]), 8000);
      } finally {
        if (!cancelled) setReady(true);
      }
    })();
    const hardCap = setTimeout(() => !cancelled && setReady(true), 10000);
    return () => { cancelled = true; clearTimeout(hardCap); };
  }, [inView]);

  /* -------------------- Export handler -------------------- */
  const exportResumePDF = async () => {
    const node = exportWrapRef.current;
    if (!node) return;

    const pxW = Math.max(node.scrollWidth, node.clientWidth);
    const pxH = Math.max(node.scrollHeight, node.clientHeight);

    const dataUrl = await htmlToImage.toJpeg(node, {
      pixelRatio: 2,
      quality: 0.95,
      cacheBust: true,
      width: pxW,
      height: pxH,
      backgroundColor: "#F9F6F2",
      style: { transform: "none", filter: "none", overflow: "visible" },
    });

    const pdf = new jsPDF({ unit: "mm", format: "a4" });
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();

    const pxToMm = 25.4 / 96;
    const imgWmm = pxW * pxToMm;
    const imgHmm = pxH * pxToMm;

    const scale = Math.min(pageW / imgWmm, pageH / imgHmm);
    const drawW = imgWmm * scale;
    const drawH = imgHmm * scale;

    pdf.addImage(dataUrl, "JPEG", (pageW - drawW) / 2, (pageH - drawH) / 2, drawW, drawH);
    pdf.save("Lydia-Kipa-Resume.pdf");
  };

  /* -------------------- Render -------------------- */
  return (
    <section ref={sectionRef} id="resume" className="relative w-full py-24 bg-ivory text-black overflow-hidden">
      {/* Ambient accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-mauve/10 blur-3xl" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-[80%] bg-linear-to-r from-transparent via-gold/40 to-transparent" />
      </div>

      {/* CLEAN WRAPPER: captured for PDF */}
      <div
        ref={exportWrapRef}
        id="resume-export"
        style={{ position: "relative", background: "#F9F6F2", overflow: "visible", transform: "none", filter: "none" }}
      >
        <Motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto w-full max-w-4xl px-6 md:px-10"
        >
          {/* Header + Download */}
          <Motion.div variants={item} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold tracking-tight">Comprehensive CV / Résumé</h2>
              <p className="mt-3 font-sans text-black/80">
                Education, Work Experience, Skills, Achievements, and Community — presented as supplied.
              </p>
              <div className="mt-4 h-0.5 w-28 bg-linear-to-r from-gold to-transparent rounded-full" />
            </div>

            <Motion.button
              variants={item}
              {...cardHover}
              onClick={exportResumePDF}
              disabled={!ready}
              className={`inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-5 py-2.5 text-sm font-sans transition focus:outline-none focus:ring-2 ring-gold ${
                ready ? "text-ivory bg-charcoal hover:opacity-90 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              <Download className="h-4 w-4" />
              {ready ? "Download Resume (PDF)" : "Preparing..."}
            </Motion.button>
          </Motion.div>

          {/* Your supplied content (unaltered wording) */}
          <Motion.div
            variants={item}
            className="rounded-2xl border border-black/10 bg-white/70 p-6 shadow-soft space-y-6 leading-relaxed"
          >
            <p>Johannesburg, South Africa | 0843026426 | E-mail: lydiakipag@gmail.com | Instagram: @lydia.g_kipa</p>

            <p>
              <strong>Creative Philosophy:</strong><br />
              I create cinema that listens to the soul, moves through emotion like light through glass and honour stories that whisper before they roar.
            </p>

            <h3 className="text-xl font-semibold">Personal Profile</h3>
            <p>
              A filmmaker shaped by curiosity, instinct and a deep love for storytelling that breathes life into emotion. My creative journey flows between directing, writing and performance, allowing me to build worlds from the inside out. I am drawn to stories that live in the quiet corners of the human spirit and I aim to create cinema that feels intimate, courageous and unforgettable. I aspire to grow as a visionary filmmaker dedicated to narrative truth, visual poetry and powerful character driven work.
            </p>

            <h3 className="text-xl font-semibold">Work Experience</h3>
            <p><strong>Director | Studio Gabrielle | 2023 to Present</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Directed short narrative projects exploring emotional depth and psychological themes</li>
              <li>Led creative development and vision execution across concept, performance and visual language</li>
              <li>Produced and collaborated with multidisciplinary teams to bring projects to completion</li>
            </ul>

            <p><strong>Production Designer | Studio Gabrielle | 2023 to Present</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Designed visual environments that reflect character arcs and thematic tone</li>
              <li>Sourced and curated props, wardrobe and set elements to elevate cinematic mood</li>
              <li>Assisted in realising strong visual identities for independent productions</li>
            </ul>

            <p><strong>Producer | Independent Projects | 2023 to Present</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Coordinated logistics, scheduling and production resources</li>
              <li>Oversaw project timelines and ensured smooth production execution</li>
              <li>Supported all phases of independent short film production</li>
            </ul>

            <h3 className="text-xl font-semibold">Work Experience:</h3>
            <p><strong>Sales Assistant (Part Time) | McChullagh &amp; Bothwell | 2022 to Present</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Maintained professional customer service and client interaction</li>
              <li>Developed strong organisational and multitasking skills in a fast paced environment</li>
              <li>Supported store presentation and contributed to a team oriented workspace</li>
            </ul>

            <h3 className="text-xl font-semibold">Education</h3>
            <p><strong>Bachelor of Motion Picture | AFDA | Expected 2026</strong><br />
            Focus: Directing, Writing, Production Design, Performance</p>

            <h3 className="text-xl font-semibold">Skills</h3>
            <p><strong>Technical Skills:</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Directing and creative leadership</li>
              <li>Production design and visual world building</li>
              <li>Story development and scriptwriting</li>
              <li>Cinematic concept development</li>
            </ul>

            <p><strong>Soft Skills:</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Creative problem solving</li>
              <li>Collaborative leadership</li>
              <li>Emotional intelligence and communication</li>
              <li>Adaptability and artistic intuition</li>
            </ul>

            <h3 className="text-xl font-semibold">Achievements / Awards</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Participated in independent short films that received recognition in the 24 Hour Film Race</li>
            </ul>

            <h3 className="text-xl font-semibold">Volunteer Work / Community</h3>
            <p>Volunteer | SPCA and local animal shelters | 2023 to Present</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Assisted with animal care and shelter support tasks</li>
              <li>Contributed to community outreach and wellbeing initiatives</li>
              <li>Demonstrated compassion, commitment and responsibility in service roles</li>
            </ul>

            <p>Active collaboration and creative support in student and emerging filmmaker networks</p>

            <h3 className="text-xl font-semibold">Involvement:</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Active collaboration and creative support in student and emerging filmmaker networks</li>
            </ul>

            <p><em>Driven by story. Grounded in truth. Creating cinema that lingers.</em></p>
          </Motion.div>

          <Motion.div variants={item} className="mt-10 text-sm font-sans text-black/70 text-center">
            Updated {new Date().getFullYear()} — Lydia Kipa · Director &amp; Visual Storyteller
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  );
};

export default Resume;
