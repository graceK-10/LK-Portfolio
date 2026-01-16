// src/components/Footer.jsx
import React, { useEffect } from "react";
import { motion as Motion } from "framer-motion";

const Footer = () => {
  // Enable smooth scrolling even if you didn't add `html.scroll-smooth`
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    if (!prev) root.style.scrollBehavior = "smooth";
    return () => {
      root.style.scrollBehavior = prev;
    };
  }, []);

  const scrollToId = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      // if you have a fixed header, add scroll-mt-* to the section in your markup
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // keep the hash without causing a jump/route change
      history.replaceState(null, "", `#${id}`);
    } else {
      // fallback if the element isn't on the current DOM (e.g., different route)
      window.location.hash = id;
    }
  };

  const navLinks = [
    { name: "Home",         href: "#home",          onClick: scrollToId("home") },
    { name: "About Me",     href: "#about",         onClick: scrollToId("about") },
    { name: "Reel 1",       href: "#reel-one",      onClick: scrollToId("reel-one") },
    { name: "Brand Scheme", href: "#brand-scheme",  onClick: scrollToId("brand-scheme") },
    { name: "Reel 2",       href: "#reel-two",      onClick: scrollToId("reel-two") },
    { name: "Resume",       href: "#resume",        onClick: scrollToId("resume") },
    { name: "Business Card",href: "#business-card", onClick: scrollToId("business-card") },
  ];

  return (
    <footer className="relative bg-charcoal text-white py-16 overflow-hidden">
      {/* Ambient accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-mauve/15 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex flex-col items-center text-center px-6 max-w-6xl">
        {/* Navigation links */}
        <Motion.nav
          className="flex flex-wrap justify-center gap-x-3 gap-y-3 mb-8 text-sm font-serif tracking-wide"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {navLinks.map((link, idx) => (
            <React.Fragment key={link.name}>
              <a
                href={link.href}                 // keeps the hash visible in the URL
                onClick={link.onClick}           // prevents default + smooth scroll
                className="text-white hover:text-gold transition-colors duration-300"
              >
                {link.name.toUpperCase()}
              </a>
              {idx < navLinks.length - 1 && (
                <span className="text-white/50 mx-2 select-none">|</span>
              )}
            </React.Fragment>
          ))}
        </Motion.nav>

        {/* Divider */}
        <div className="w-32 h-px bg-ivory/20 mb-4" />

        {/* Copyright */}
        <p className="text-xs text-ivory/60 tracking-[0.15em]">
          © {new Date().getFullYear()} Lydia Kipa — All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
