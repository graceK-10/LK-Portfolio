import React from 'react';
import logo from '../assets/images/kuma_logo_remove_uuikcm.png'
import background from '../assets/images/Welcome_Page_Background_Image_vl3v36.png'
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
    return (
<section
  className="relative min-h-screen w-screen overflow-hidden flex items-center justify-center bg-cover bg-center bg-no-repeat m-0 p-0"
  style={{
    backgroundImage: `url(${background})`,
    backgroundSize: "110% auto",
    backgroundPosition: "center",
  }}
>

      <div className="relative z-10 text-center w-11/12 md:w-2/3">
        <div className="logo-container h-70 w-70 flex items-center justify-center absolute bottom-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <img
            src={logo}
            alt="Kuma Logo"
            className="logo w-full h-full object-contain"
          />
        </div>

        <h1 className="text-white font-cmu text-5xl md:text-6xl font-semibold mb-4">
          Welcome to <span className="italic">Kuma Living</span>
        </h1>

        <p className="text-[#ada756] font-sansAlt text-lg md:text-xl mb-10 leading-relaxed flex items-center justify-center relative left-1/4 transform -translate-x- w-1/2">
          This is your space to escape stress, find inspiration, and navigate
          the challenges of modern life on a natural path to well-being.
        </p>

        <a href="#about" className="group inline-flex items-center gap-2 border border-white text-white px-8 py-3 text-sm uppercase tracking-wider hover:bg-white hover:text-black transition">
          Explore
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>
    </section>
    )
}

export default HeroSection;