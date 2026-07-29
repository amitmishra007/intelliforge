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
      {/* ================= Trigger ================= */}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="
          group
          relative
          flex
          items-center
          gap-2
          overflow-hidden
          rounded-full
          px-5
          py-2.5
          text-[15px]
          font-medium
          tracking-[-0.01em]
          text-slate-600
          transition-all
          duration-500
          hover:text-slate-900
        "
      >
        {/* Glass background */}

        <span
          className="
            absolute
            inset-0
            rounded-full
            opacity-0
            transition-all
            duration-500
            group-hover:opacity-100
          "
          style={{
            background:
              "linear-gradient(180deg,rgba(255,255,255,.75),rgba(255,255,255,.35))",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,.45)",
            boxShadow:
              "0 10px 28px rgba(15,23,42,.08), inset 0 1px 0 rgba(255,255,255,.8)",
          }}
        />

        {/* Gold ambient glow */}

        <span
          className="
            absolute
            left-1/2
            bottom-0
            h-8
            w-14
            -translate-x-1/2
            rounded-full
            opacity-0
            blur-2xl
            transition-all
            duration-500
            group-hover:opacity-100
          "
          style={{
            background: "rgba(212,175,55,.35)",
          }}
        />

        {/* Gloss line */}

        <span className="absolute left-3 right-3 top-0 h-px rounded-full bg-white/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <Layers3
          strokeWidth={1.8}
          className="
            relative
            z-10
            h-4
            w-4
            text-amber-600
            transition-all
            duration-300
            group-hover:-translate-y-0.5
            group-hover:rotate-6
          "
        />

        <span className="relative z-10">Services</span>

        <ChevronDown
          strokeWidth={1.8}
          className={`
            relative
            z-10
            h-4
            w-4
            transition-all
            duration-300
            ${open ? "rotate-180 text-amber-600" : ""}
          `}
        />
      </button>

      {/* ================= Dropdown ================= */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: 18,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 18,
              scale: 0.95,
            }}
            transition={{
              duration: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              absolute
              left-1/2
              top-full
              z-50
              mt-5
              w-[430px]
              -translate-x-1/2
              overflow-hidden
              rounded-[30px]
              p-4
            "
            style={{
              background:
                "linear-gradient(180deg,rgba(255,255,255,.88),rgba(247,249,253,.74))",
              backdropFilter: "blur(28px)",
              border: "1px solid rgba(255,255,255,.55)",
              boxShadow:
                "0 30px 80px rgba(15,23,42,.14), inset 0 1px 0 rgba(255,255,255,.85)",
            }}
          >
            {/* Decorative glow */}

            <div
              className="
                absolute
                -top-16
                right-0
                h-44
                w-44
                rounded-full
                blur-3xl
                opacity-70
              "
              style={{
                background:
                  "radial-gradient(circle, rgba(212,175,55,.28), transparent 70%)",
              }}
            />

            <div className="relative space-y-2">
              {" "}
              {services.map(({ title, description, href, icon: Icon }) => (
                <Link
                  key={title}
                  href={href}
                  className="
                      group
                      relative
                      flex
                      items-center
                      gap-4
                      overflow-hidden
                      rounded-2xl
                      p-4
                      transition-all
                      duration-500
                    "
                >
                  {/* Hover Glass Layer */}

                  <motion.div
                    className="
                        absolute
                        inset-0
                        rounded-2xl
                      "
                    initial={{
                      opacity: 0,
                      scale: 0.98,
                    }}
                    whileHover={{
                      opacity: 1,
                      scale: 1,
                    }}
                    transition={{
                      duration: 0.35,
                    }}
                    style={{
                      background:
                        "linear-gradient(180deg,rgba(255,255,255,.96),rgba(250,248,240,.88))",
                      border: "1px solid rgba(212,175,55,.22)",
                      boxShadow: "0 18px 36px rgba(212,175,55,.14)",
                    }}
                  />

                  {/* Gold Accent */}

                  <motion.span
                    className="
                        absolute
                        left-0
                        top-3
                        bottom-3
                        w-1
                        rounded-full
                        origin-center
                      "
                    initial={{
                      scaleY: 0,
                    }}
                    whileHover={{
                      scaleY: 1,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                    style={{
                      background:
                        "linear-gradient(180deg,#f5d76e,#d4af37,#f5d76e)",
                      boxShadow: "0 0 14px rgba(212,175,55,.45)",
                    }}
                  />

                  {/* Icon */}

                  <motion.div
                    whileHover={{
                      y: -2,
                      rotate: -5,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                    className="
                        relative
                        z-10
                        flex
                        h-12
                        w-12
                        shrink-0
                        items-center
                        justify-center
                        rounded-2xl
                      "
                    style={{
                      background:
                        "radial-gradient(circle at top,rgba(255,255,255,.96),rgba(245,245,255,.78))",
                      border: "1px solid rgba(212,175,55,.25)",
                      boxShadow: "0 8px 18px rgba(15,23,42,.08)",
                    }}
                  >
                    <Icon
                      className="
                          h-5
                          w-5
                          text-amber-600
                          transition-all
                          duration-300
                          group-hover:text-yellow-500
                        "
                      strokeWidth={1.8}
                    />
                  </motion.div>

                  {/* Content */}

                  <div className="relative z-10 flex-1">
                    <p
                      className="
                          text-[15px]
                          font-semibold
                          tracking-[-0.01em]
                          text-slate-900
                          transition-colors
                          duration-300
                          group-hover:text-amber-700
                        "
                    >
                      {title}
                    </p>

                    <p
                      className="
                          mt-1
                          text-[13px]
                          leading-relaxed
                          text-slate-600
                        "
                    >
                      {description}
                    </p>
                  </div>

                  {/* Arrow */}

                  <motion.div
                    className="relative z-10"
                    whileHover={{
                      x: 3,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                  >
                    <ChevronDown
                      className="
                          h-4
                          w-4
                          -rotate-90
                          text-slate-400
                          transition-colors
                          duration-300
                          group-hover:text-amber-500
                        "
                      strokeWidth={2}
                    />
                  </motion.div>

                  {/* Gloss Sweep */}

                  <motion.div
                    className="
                        absolute
                        inset-y-0
                        -left-24
                        w-20
                        skew-x-[-25deg]
                      "
                    style={{
                      background:
                        "linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent)",
                    }}
                    whileHover={{
                      x: 520,
                    }}
                    transition={{
                      duration: 0.9,
                      ease: "easeOut",
                    }}
                  />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
