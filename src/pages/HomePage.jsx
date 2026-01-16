// src/pages/HomePage.jsx
import React from "react";
import { Play } from "lucide-react";

import HeroSection from "../components/HeroSection";
import AboutUsSection from "../components/AboutUsSection";

// Reels
import ReelOne from "./ReelOne";
import ReelTwo from "./ReelTwo";

import BrandSchemeBanner from "../sections/BrandSchemeBanner";
import Resume from "../sections/Resume";
import BusinessCard from "../sections/BusinessCard";

import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <>
      {/* Hero */}
      <HeroSection />

      {/* About */}
      <AboutUsSection />

      {/* Reels */}
      <ReelOne />
      <BrandSchemeBanner />
      <ReelTwo />
      <Resume />
      <BusinessCard />

      <Footer />
    </>
  );
};

export default HomePage;
