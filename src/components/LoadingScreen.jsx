import React from "react";
import logo from "../assets/images/kuma_logo_remove_uuikcm.png"; // ✅ your logo

/**
 * LoadingScreen
 * - Fullscreen, light, modern loader
 * - Gentle float on the logo + subtle spinning ring
 * - Respects reduced-motion preferences
 *
 * Props:
 *  - message?: string  // optional small caption under the loader
 */
export default function LoadingScreen({ message = "Loading…" }) {
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#f6f6f4]"
      role="status"
      aria-busy="true"
      aria-live="polite"
    >
      {/* Spinner ring */}
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-0 rounded-full border-[6px] border-transparent"
          aria-hidden="true"
          style={{
            borderTopColor: "#e6e55c",
            borderRightColor: "#d4af37",
            filter: "blur(0.2px)",
            animation: "spin 1.4s linear infinite",
            width: "180px",
            height: "180px",
          }}
        />

        {/* Inner soft glow */}
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          aria-hidden="true"
          style={{
            boxShadow:
              "inset 0 0 40px 10px rgba(230,229,92,0.12), 0 4px 22px rgba(0,0,0,0.06)",
            width: "180px",
            height: "180px",
          }}
        />

        {/* Logo */}
        <div className="relative flex items-center justify-center">
          <img
            src={logo}
            alt="Kuma"
            width={120}
            height={120}
            className="select-none"
            style={{
              animation: "float 4s ease-in-out infinite",
              willChange: "transform",
            }}
          />
        </div>
      </div>

      {/* Caption */}
      <div className="sr-only">{message}</div>

      {/* Optional visible caption (uncomment if you want it visible) */}
      {/* <p className="absolute bottom-[12vh] text-sm tracking-wide text-gray-500">
        {message}
      </p> */}

      {/* Keyframes (scoped) */}
      <style>{`
        @keyframes float {
          0%   { transform: translateY(0) }
          50%  { transform: translateY(-8px) }
          100% { transform: translateY(0) }
        }
        @keyframes spin {
          to { transform: rotate(360deg) }
        }

        /* Respect reduced motion */
        @media (prefers-reduced-motion: reduce) {
          img[alt="Kuma"] { animation: none !important; }
          .pointer-events-none[aria-hidden="true"] { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
