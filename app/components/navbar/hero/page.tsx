"use client";

import { useState } from "react";

import HeroCarousel from "./HeroCarousel";

import MobileAppSlide from "./MobileAppSlide";
// import WebSlide from "./WebSlide";
// import CloudSlide from "./CloudSlide";

export default function HeroSection() {
  const [heroPaused, setHeroPaused] = useState(false);

  return (
    <HeroCarousel
      slides={[
        MobileAppSlide,
        // WebSlide,
        // CloudSlide,
      ]}
      heroPaused={heroPaused}
      setHeroPaused={setHeroPaused}
      autoPlay
      interval={6000}
      onSlideChange={(index) => {
        console.log(index);
      }}
    />
  );
}
