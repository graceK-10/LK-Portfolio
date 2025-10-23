import React, { useEffect } from "react";
import backgroundVideo from "../assets/videos/Page_3_Background_Video.mp4";
import editorsPhoto from "../assets/images/noxy-mhlongo-1.jpg";
import painBalm from "../assets/images/pain_balm.png";
import React, { useEffect } from "react";
import backgroundVideo from "../assets/videos/Page_3_Background_Video.mp4";
import editorsPhoto from "../assets/images/noxy-mhlongo-1.jpg";
import painBalm from "../assets/images/pain_balm.png";

const EditorsPickSection = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

const EditorsPickSection = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section
      id="editor"
      className="relative min-h-screen w-full flex items-center justify-center bg-cover bg-center"
    >
    <section
      id="editor"
      className="relative min-h-screen w-full flex items-center justify-center bg-cover bg-center"
    >
      <div className="absolute inset-0">
        <video
          src={backgroundVideo}
          autoPlay
          loop
          muted
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-stretch flex-grow m-[6rem] text-gray-800">
      <div className="relative z-10 flex flex-col md:flex-row items-stretch flex-grow m-[6rem] text-gray-800">
        
        <aside className="md:w-1/3 w-full text-center flex flex-col justify-between">
          <div className="flex flex-col items-center w-full">
            <div className="bg-white/60 p-4 ">
              <img
                src={editorsPhoto}
                alt="Editor"
                className="w-full h-full object-cover"
              />
            </div>
        <aside className="md:w-1/3 w-full text-center flex flex-col justify-between">
          <div className="flex flex-col items-center w-full">
            <div className="bg-white/60 p-4 ">
              <img
                src={editorsPhoto}
                alt="Editor"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-white/70 shadow-md mt-6 w-full text-center p-6">
              <h3 className="text-xl text-gray-500 font-medium mb-6">
                Editor’s Pick of the Week
              </h3>
            <div className="bg-white/70 shadow-md mt-6 w-full text-center p-6">
              <h3 className="text-xl text-gray-500 font-medium mb-6">
                Editor’s Pick of the Week
              </h3>

              <div className="grid md:grid-cols-2 items-center gap-6">
                <img
                  src={painBalm}
                  alt="Kuma Pain Balm"
                  className="w-full h-full object-cover rounded-xl"
                />
              <div className="grid md:grid-cols-2 items-center gap-6">
                <img
                  src={painBalm}
                  alt="Kuma Pain Balm"
                  className="w-full h-full object-cover rounded-xl"
                />

                <div>
                  <h4 className="font-semibold text-[#D4AF37] mb-2 text-2xl">
                    KUMA PAIN BALM
                  </h4>
                  <p className="text-md text-gray-600 mb-4">
                    Get 10% off when you purchase Kuma Products to the value of R500.
                  </p>
                <div>
                  <h4 className="font-semibold text-[#D4AF37] mb-2 text-2xl">
                    KUMA PAIN BALM
                  </h4>
                  <p className="text-md text-gray-600 mb-4">
                    Get 10% off when you purchase Kuma Products to the value of R500.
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
        </aside>

        <main className="flex-1 p-4 bg-white/70 md:ml-4 mt-8 md:mt-0 flex flex-col">
          <article className="max-w-3xl mx-auto">
            <header className="mb-6 text-center md:text-left">
              <h2 className="text-5xl font-serif text-[#413b3b] mt-8">from the editor</h2>
              <h3 className="text-[#D4AF37] tracking-widest text-xl font-semibold mt-2">
                NOXY’S NOTE
              </h3>
            </header>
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
        </aside>

        <main className="flex-1 p-4 bg-white/70 md:ml-4 mt-8 md:mt-0 flex flex-col">
          <article className="max-w-3xl mx-auto">
            <header className="mb-6 text-center md:text-left">
              <h2 className="text-5xl font-serif text-[#413b3b] mt-8">from the editor</h2>
              <h3 className="text-[#D4AF37] tracking-widest text-xl font-semibold mt-2">
                NOXY’S NOTE
              </h3>
            </header>

            <section className="space-y-6 leading-relaxed text-gray-700 text-xl">
              <p>
                This week at Kuma Living, we celebrate the inspiring journey of a
                Limpopo farmer who’s building a beauty brand from her goat farm.
                Plus, we're diving into the science of how cannabis and alcohol
                affect the body and mind differently.
              </p>
              <p>
                We also explore the growing popularity of energy drinks in South
                Africa and the health risks that come with them. From understanding
                how substances impact our consciousness to learning about
                entrepreneurship and wellness, this week’s stories are a testament
                to finding balance in all aspects of life.
              </p>
            </section>

            <div className="flex justify-center mt-8">
              <a
                href="#chronicles"
                className="border border-gray-800 px-6 py-2 hover:bg-gray-800 hover:text-white transition"
              >
                Read The Latest News
              </a>
            </div>
          </article>
        </main>
            <section className="space-y-6 leading-relaxed text-gray-700 text-xl">
              <p>
                This week at Kuma Living, we celebrate the inspiring journey of a
                Limpopo farmer who’s building a beauty brand from her goat farm.
                Plus, we're diving into the science of how cannabis and alcohol
                affect the body and mind differently.
              </p>
              <p>
                We also explore the growing popularity of energy drinks in South
                Africa and the health risks that come with them. From understanding
                how substances impact our consciousness to learning about
                entrepreneurship and wellness, this week’s stories are a testament
                to finding balance in all aspects of life.
              </p>
            </section>

            <div className="flex justify-center mt-8">
              <a
                href="#chronicles"
                className="border border-gray-800 px-6 py-2 hover:bg-gray-800 hover:text-white transition"
              >
                Read The Latest News
              </a>
            </div>
          </article>
        </main>
      </div>
    </section>
  );
};
  );
};

export default EditorsPickSection;