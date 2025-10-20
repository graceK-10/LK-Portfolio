import React from 'react'
import { ArrowRight } from "lucide-react";
import aboutImage from '../assets/images/about-us-image.png'

const AboutUsSection = () => {
    return(
        <>
        <section className="relative h-screen w-full flex bg-cover bg-center">
      <div className=" w-screen h-96 md:h-full ">
        <img
          src={aboutImage}
          alt="Stretching woman"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="md:w-1/2 w-full h-full bg-[#717b61]/75 flex items-center justify-center text-center p-8 md:p-16 absolute right-0 top-0">
        <div className="max-w-xl">
          <h3 className="uppercase tracking-[2px] text-sm text-white mb-3">
            About Us
          </h3>

          <h2 className="font-cmu text-3xl sm:text-4xl md:text-5xl text-white font-semibold leading-snug mb-6">
            We keep it all the way{" "}
            <span className="italic text-[#e6e55c]">Real</span>
          </h2>

          <p className="text-white font-sansAlt text-base sm:text-lg leading-relaxed mb-10">
            Some brands are built to sell. We were built to share.{" "}
            <span className="italic">Kuma Living</span> is a content-first
            extension of <span className="italic">Kuma Real Health</span>,
            born from our belief that real, clean wellness starts with real,
            honest conversations. We believe in beauty that’s refreshingly
            real, served up with honest words and a healthy dose of wit.
            <br />
            <br />
            So, come for the unfiltered content. Stay for the community. The
            Shop? Well, we had to put all this realness somewhere.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group inline-flex items-center justify-center gap-2 border border-[#e6e55c] text-white px-8 py-3 text-sm uppercase tracking-wider hover:bg-[#ada756] hover:text-white transition">
              Explore Content
            </button>

            <button className="border border-[#e6e55c] text-white px-8 py-3 text-sm uppercase tracking-wider hover:bg-[#ada756] hover:text-white transition">
              Shop
            </button>
          </div>

          <div className="mt-16 flex flex-col items-center text-white text-xs tracking-widest">
            <p>SCROLL TO SEE THE LATEST CONTENT</p>
            <div className="mt-4 border border-[#e6e55c] rounded-full p-1 animate-bounce">
              <ArrowRight className="w-4 h-4 rotate-90 text-[#e6e55c]" />
            </div>
          </div>
        </div>
      </div>
    </section>
        </>
    )
}

export default AboutUsSection;