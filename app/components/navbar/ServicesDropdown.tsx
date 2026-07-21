"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Code2,
  Smartphone,
  TrendingUp,
  Palette,
  Layers3,
} from "lucide-react";

const services = [
  {
    title: "Website Development",
    description: "Modern, fast and scalable websites.",
    href: "/services/web-development",
    icon: Code2,
  },
  {
    title: "Mobile Application Development",
    description: "Powerful Android and iOS applications.",
    href: "/services/mobile-development",
    icon: Smartphone,
  },
  {
    title: "SEO / SMO / Campaign Management",
    description: "Grow your digital presence.",
    href: "/services/digital-marketing",
    icon: TrendingUp,
  },
  {
    title: "Branding & Graphics",
    description: "Logos, visuals and brand identity.",
    href: "/services/branding",
    icon: Palette,
  },
];

export default function ServicesDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Trigger */}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="
          group
          relative
          flex
          items-center
          gap-2
          rounded-full
          px-5
          py-2.5
          text-[15px]
          font-medium
          tracking-[-0.01em]
          text-foreground/70
          transition-default
          hover:text-foreground
        "
        aria-expanded={open}
      >
        {/* Hover layer */}

        <span
          className="
            absolute
            inset-0
            rounded-full
            bg-primary/10
            opacity-0
            scale-90
            backdrop-blur-sm
            transition-default
            group-hover:scale-100
            group-hover:opacity-100
          "
        />

        <Layers3
          className="
            relative
            z-10
            h-4
            w-4
            transition-transform
            duration-300
            group-hover:-translate-y-0.5
          "
          strokeWidth={1.8}
        />

        <span className="relative z-10">Services</span>

        <ChevronDown
          className={`
            relative
            z-10
            h-4
            w-4
            transition-transform
            duration-300
            ${open ? "rotate-180" : ""}
          `}
          strokeWidth={1.8}
        />
      </button>

      {/* Dropdown */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: 12,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 12,
              scale: 0.96,
            }}
            transition={{
              duration: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              absolute
              left-1/2
              top-full
              mt-4
              w-97.5
              -translate-x-1/2
              rounded-3xl
              border
              border-border/60
              bg-popover/80
              p-3
              shadow-xl
              backdrop-blur-2xl
            "
          >
            <div className="space-y-1">
              {services.map(({ title, description, href, icon: Icon }) => (
                <Link
                  key={title}
                  href={href}
                  className="
                      group
                      relative
                      flex
                      gap-4
                      overflow-hidden
                      rounded-2xl
                      p-3.5
                      transition-default
                      hover:bg-primary/10
                    "
                >
                  {/* Left accent */}

                  <span
                    className="
                        absolute
                        left-0
                        top-0
                        h-full
                        w-1
                        scale-y-0
                        rounded-full
                        bg-primary
                        transition-transform
                        duration-300
                        group-hover:scale-y-100
                      "
                  />

                  {/* Icon */}

                  <div
                    className="
                        flex
                        h-10
                        w-10
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        border
                        border-border/60
                        bg-card
                        transition-default
                        group-hover:border-primary/30
                        group-hover:bg-primary/10
                      "
                  >
                    <Icon
                      className="
                          h-5
                          w-5
                          text-primary
                          transition-transform
                          duration-300
                          group-hover:-translate-y-1
                        "
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* Text */}

                  <div>
                    <p
                      className="
                          text-sm
                          font-medium
                          text-foreground
                          transition-colors
                          duration-300
                          group-hover:text-primary
                        "
                    >
                      {title}
                    </p>

                    <p
                      className="
                          mt-1
                          text-xs
                          leading-relaxed
                          text-muted
                        "
                    >
                      {description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
