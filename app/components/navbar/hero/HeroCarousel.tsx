"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export interface HeroSlideProps {
  heroPaused: boolean;
  setHeroPaused: React.Dispatch<React.SetStateAction<boolean>>;
  active: boolean;
}

interface HeroCarouselProps {
  slides: React.ComponentType<HeroSlideProps>[];

  heroPaused: boolean;
  setHeroPaused: React.Dispatch<React.SetStateAction<boolean>>;

  autoPlay?: boolean;
  interval?: number;
  initialSlide?: number;

  onSlideChange?: (index: number) => void;
}

export default function HeroCarousel({
  slides,
  heroPaused,
  setHeroPaused,
  autoPlay = true,
  interval = 6000,
  initialSlide = 0,
  onSlideChange,
}: HeroCarouselProps) {
  const [index, setIndex] = useState(initialSlide);

  useEffect(() => {
    if (!autoPlay || heroPaused || slides.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => {
        const next = (prev + 1) % slides.length;
        onSlideChange?.(next);
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, heroPaused, interval, slides.length, onSlideChange]);

  const Slide = slides[index];

  return (
    <section className="relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -80 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Slide heroPaused={heroPaused} setHeroPaused={setHeroPaused} active />
        </motion.div>
      </AnimatePresence>

      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setIndex(i);
                onSlideChange?.(i);
              }}
              aria-label={`Go to slide ${i + 1}`}
              className="group"
            >
              <motion.div
                animate={{
                  width: index === i ? 36 : 8,
                }}
                transition={{ duration: 0.35 }}
                className={`h-2 rounded-full ${
                  index === i ? "bg-white" : "bg-white/30"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
