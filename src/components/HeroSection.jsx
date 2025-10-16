import React from 'react';
import logo from '../assets/images/kuma_logo_remove_uuikcm.png'
import background from '../assets/images/Welcome_Page_Background_Image_vl3v36.png'
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
    return (
        // <div className="hero-section">
        //     <div className="w-full h-screen bg-cover bg-center left-1/2">
        //         <img src={background} alt="Background" className="background w-screen h-full object-cover " />
        //     </div>
        //     <div className="logo-container h-70 w-70 flex items-center justify-center absolute top-1/6 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        //         <img src={logo} alt="Kuma Logo" className="logo w-full h-full object-contain" />
        //     </div>
        //     <div className="text-container w-screen flex items-center justify-center">
        //         <h1 className="font-cmu text-4xl md:text-7xl text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        //             Welcome to <span className="text-italic">Kuma Living</span>
        //         </h1>
        //         <p className="text-[#ada756] text-2xl absolute text-center left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        //         This is your space to escape stress, find inspiration, and navigate the challenges of modern life on a natural path to well-being.
        //         </p>
        //         <div className="button-container">
        //         <button className="text-white bg-transparent border-2 border-white px-4 py-2">
        //             Explore
        //         </button>
        //     </div>
        //     </div>
            
            
        // </div>



        // <section className="relative h-screen w-full flex items-center justify-center bg-cover bg-center">
        //     <div className="absolute inset-0 bg-black/40">
        //         <div className="w-full h-screen bg-cover bg-center left-1/2">
        //             <img src={background} alt="Background" className="background w-screen h-full object-cover " />
        //         </div>
        //     </div>

        //     <div className="relative z-10 text-center w-11/12 md:w-2/3">
        //         <img src={logo} alt="Kuma Logo" className="flex items-center justify-center left-1/2 transform -translate-x-1/2 -translate-y-1/2 object-contain"/>
        //         <h1 className="text-white font-cmu text-5xl md:text-6xl font-semibold mb-4">
        //             Welcome to <span className="italic">Kuma Living</span>
        //         </h1>
        //         <p className="text-[#ada756] font-sansAlt text-lg md:text-xl mb-10 leading-relaxed">
        //             This is your space to escape stress, find inspiration, and navigate the challenges of modern life on a natural path to well-being.
        //         </p>

        //         <button className="border border-white text-white px-8 py-3 text-sm uppercase tracking-wider hover:bg-white hover:text-black transition">
        //             Explore <span><ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
        //         </button>
        //     </div>
        // </section>




        <section className="relative h-screen w-full flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${background})`,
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

        <button className="group inline-flex items-center gap-2 border border-white text-white px-8 py-3 text-sm uppercase tracking-wider hover:bg-white hover:text-black transition">
          Explore
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </section>
    )
}

export default HeroSection;