import React from "react";
import { useNavigate } from "react-router-dom";
import noxyImage from "../assets/images/Noxy_Image.png";
import brettImage from "../assets/images/Brett_Image.png";
import johannImage from "../assets/images/Johann_Image.png";
import mirishinImage from "../assets/images/Mirishin_Image.png";

const VoicesSection = () => {
  const navigate = useNavigate();

  const voices = [
    {
      name: "Noxolo Mhlongo",
      role: "Editor & Contributor",
      image: noxyImage,
      buttonText: "READ NOXY’S ARTICLES",
      contributor: "Noxy",
      zoom: "scale-[1.8]",
    },
    {
      name: "Brett Hilton Barber",
      role: "Editor & Contributor",
      image: brettImage,
      buttonText: "READ BRETT’S ARTICLES",
      contributor: "Brett",
      zoom: "scale-110",
    },
    {
      name: "Johann Sutherland",
      role: "Male Power Contributor",
      image: johannImage,
      buttonText: "READ JOHANN’S ARTICLES",
      contributor: "Johann",
      zoom: "scale-110",
    },
    {
      name: "Mirishin Schutte",
      role: "Female Power Contributor",
      image: mirishinImage,
      buttonText: "READ MIRISHIN’S ARTICLES",
      contributor: "Mirishin",
      zoom: "scale-[1.35]",
    },
  ];

  return (
    <section className="bg-[#717b61] text-[#ada756] py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-light mb-12">
          the voices of kuma
        </h1>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {voices.map((voice) => (
            <div
              key={voice.name}
              className="flex flex-col items-center rounded-t-[8rem] overflow-hidden text-white"
            >
              <div className="bg-[#1f3915] flex justify-center w-full">
                <div className="w-[80%] aspect-[3/4] overflow-hidden rounded-t-[8rem] flex justify-center items-center bg-[#223d20] mt-8 object-center">
                  <img
                    src={voice.image}
                    alt={voice.name}
                    className={`object-cover h-full w-full ${voice.zoom}`}
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between flex-grow p-6 text-center w-full bg-[#1f3915]">
                <div>
                  <h3 className="text-sm font-semibold mb-1">{voice.name}</h3>
                  <p className="text-lg font-light">{voice.role}</p>
                </div>
              </div>

              <button
                onClick={() =>
                  navigate(
                    `/articles?filter=Contributors&contributor=${voice.contributor}`
                  )
                }
                className="mt-4 inline-block bg-[#343434] text-[#ada756] text-xs tracking-wider px-4 py-2 hover:bg-[#3b3b3b] transition w-full"
              >
                {voice.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VoicesSection;
