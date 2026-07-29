"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface Props {
  href: string;
  children: React.ReactNode;
  icon?: LucideIcon;
}

export default function NavLink({ href, children, icon: Icon }: Props) {
  const pathname = usePathname();

  const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className="
        group
        relative
        flex
        items-center
        justify-center
        overflow-hidden
        rounded-full
        px-5
        py-2.5
        transition-all
        duration-500
      "
    >
      {/* ================= Background ================= */}

      <motion.span
        className="
          absolute
          inset-0
          rounded-full
        "
        animate={{
          opacity: active ? 1 : 0,
        }}
        transition={{ duration: 0.35 }}
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,.82), rgba(255,255,255,.58))",
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(255,255,255,.45)",
          boxShadow:
            "0 10px 35px rgba(15,23,42,.08), inset 0 1px 1px rgba(255,255,255,.75)",
        }}
      />

      {/* Hover glass */}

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
            "linear-gradient(180deg, rgba(255,255,255,.55), rgba(255,255,255,.18))",
          backdropFilter: "blur(12px)",
        }}
      />

      {/* Gold glow */}

      <motion.span
        className="
          absolute
          left-1/2
          bottom-0
          h-8
          w-14
          -translate-x-1/2
          rounded-full
          blur-2xl
        "
        animate={{
          opacity: active ? 0.35 : 0,
        }}
        transition={{ duration: 0.4 }}
        style={{
          background: "rgba(212,175,55,.65)",
        }}
      />

      {/* Top gloss */}

      <span
        className="
          absolute
          left-3
          right-3
          top-0
          h-px
          rounded-full
          bg-white/70
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
      />

      {/* Icon */}

      {Icon && (
        <motion.div
          whileHover={{
            y: -1,
          }}
          transition={{
            duration: 0.25,
          }}
          className="relative z-20 mr-2"
        >
          <Icon
            className={`h-4 w-4 transition-colors duration-300 ${
              active
                ? "text-amber-600"
                : "text-slate-600 group-hover:text-amber-500"
            }`}
            strokeWidth={1.8}
          />
        </motion.div>
      )}

      {/* Text */}

      <motion.span
        whileHover={{
          y: -1,
        }}
        transition={{
          duration: 0.25,
        }}
        className={`relative z-20 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
          active
            ? "text-slate-900"
            : "text-slate-600 group-hover:text-slate-900"
        }`}
      >
        {children}
      </motion.span>

      {/* ================= Active Indicator ================= */}

      {active && (
        <motion.div
          layoutId="hero-nav-indicator"
          transition={{
            type: "spring",
            stiffness: 420,
            damping: 34,
          }}
          className="
            absolute
            left-1/2
            -bottom-1.5
            h-1.5
            w-14
            -translate-x-1/2
            overflow-hidden
            rounded-full
          "
          style={{
            background: "linear-gradient(90deg,#f5d76e,#d4af37,#f5d76e)",
            boxShadow:
              "0 0 10px rgba(212,175,55,.35),0 0 30px rgba(212,175,55,.16)",
          }}
        >
          {/* Shine */}

          <motion.span
            className="
              absolute
              inset-y-0
              w-8
              rounded-full
            "
            style={{
              background:
                "linear-gradient(90deg,transparent,rgba(255,255,255,.9),transparent)",
              filter: "blur(2px)",
            }}
            animate={{
              x: ["-120%", "250%"],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Breathing glow */}

          <motion.span
            className="
              absolute
              inset-0
              rounded-full
            "
            style={{
              background:
                "linear-gradient(90deg,rgba(255,255,255,.15),rgba(255,255,255,.55),rgba(255,255,255,.15))",
            }}
            animate={{
              opacity: [0.4, 0.9, 0.4],
            }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
            }}
          />
        </motion.div>
      )}
    </Link>
  );
}
