import React from 'react'
import backgroundVideo from '../assets/videos/Page_3_Background_Video.mp4'
import editorsPhoto from '../assets/images/noxy-mhlongo-1.jpg'
import painBalm from '../assets/images/pain_balm.png'

const AboutUsSection = () => {
  return (
    <section id="editor" className="relative h-full w-full flex items-center justify-center bg-cover bg-center">
      <div className="absolute inset-0">
        <video
          src={backgroundVideo}
          autoPlay
          loop
          muted
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-[95%] w-full mx-auto grid md:grid-cols-[1.1fr_1.6fr] gap-6 items-start justify-center px-6 mt-6 mb-8">
        
        <div className="flex flex-col items-center w-full">
          <div className="bg-white/60 p-4 shadow-md w-100">
            <img
              src={editorsPhoto}
              alt="Editor"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-white/70 shadow-md mt-6 w-100 text-center p-6">
            <h3 className="text-xl text-gray-500 font-medium mb-6">
              Editor’s Pick of the Week
            </h3>

            <div className="grid md:grid-cols-2 items-center gap-6">
              <img
                src={painBalm}
                alt="Kuma Pain Balm"
                className="w-full h-full object-cover"
              />

              <div>
                <h4 className="font-semibold text-[#ada756] mb-2 text-2xl">
                  KUMA PAIN BALM
                </h4>
                <p className="text-md text-gray-600 mb-4">
                  Get 10% off when you purchase Kuma Products to the value of R500
                </p>

                <button className="relative px-6 py-2 rounded-full text-[#000] bg-[#ada756] overflow-hidden group">
                  <span className="absolute inset-0 rounded-full p-[3px] bg-[conic-gradient(#ada756,#e6e55c,#ada756)] animate-[spin_3s_linear_infinite]"></span>
                  <span className="absolute inset-[3px] bg-white rounded-full group-hover:bg-[#ada756] transition-colors duration-500"></span>
                  <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                    Buy Now
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/70 p-8 shadow-md h-full w-full">
          <h2 className="text-5xl font-serif m-4">from the editor</h2>
          <h3 className="text-[#ada756] tracking-widest text-xl font-semibold m-5">
            NOXY’S NOTE
          </h3>

          <p className="text-gray-700 leading-relaxed m-4">
            This week at Kuma Living, we celebrate the inspiring journey of a
            Limpopo farmer who’s building a beauty brand from her goat farm.
            Plus, we're diving into the science of how cannabis and alcohol
            affect the body and mind differently.
          </p>
          <p className="text-gray-700 leading-relaxed m-6">
            We also explore the growing popularity of energy drinks in South
            Africa and the health risks that come with them. From understanding
            how substances impact our consciousness to learning about
            entrepreneurship and wellness, this week’s stories are a testament
            to finding balance in all aspects of life.
          </p>

          <a href="#chronicles" className="border border-gray-800 px-6 py-2 hover:bg-gray-800 hover:text-white transition block mx-auto">
            Read The Latest News
          </a>
        </div>
      </div>
    </section>
  )
}

export default AboutUsSection
