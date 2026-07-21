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
      className={`
        group
        relative
        flex
        items-center
        justify-center
        overflow-hidden
        rounded-full
        px-5
        py-2.5
        text-[15px]
        font-medium
        tracking-[-0.01em]
        transition-all
        duration-300
        ${
          active
            ? "text-foreground"
            : "text-foreground/70 hover:text-foreground"
        }
      `}
    >
      {/* Premium glass hover layer */}
      <span
        className="
          absolute
          inset-0
          rounded-full
          bg-linear-to-b
          from-white/10
          to-transparent
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
      />

      {/* Soft blue glow */}
      <span
        className="
          absolute
          inset-x-3
          bottom-0
          h-8
          rounded-full
          bg-primary/20
          blur-xl
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      {/* Border shine */}
      <span
        className="
          absolute
          inset-0
          rounded-full
          border
          border-transparent
          transition-all
          duration-300
          group-hover:border-primary/20
        "
      />

      {/* Text */}
      {/* Icon */}
      {Icon && (
        <Icon
          className="
      relative
      z-10
      mr-2
      h-4
      w-4
      transition-transform
      duration-300
      group-hover:-translate-y-px
    "
          strokeWidth={1.8}
        />
      )}

      {/* Text */}
      <span
        className="
    relative
    z-10
    transition-transform
    duration-300
    group-hover:-translate-y-px
  "
      >
        {children}
      </span>

      {/* Active indicator */}
      {active && (
        <motion.span
          layoutId="nav-active-indicator"
          className="
      absolute
      bottom-1
      left-1/2
      h-0.75
      w-8
      -translate-x-1/2
      overflow-hidden
      rounded-full
      bg-linear-to-r
      from-primary
      via-primary-hover
      to-primary
      shadow-[0_0_12px_var(--primary)]
    "
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 32,
          }}
        >
          {/* Inner light sweep */}
          <motion.span
            className="
        absolute
        inset-0
        rounded-full
        bg-white/40
      "
            initial={{
              x: "-100%",
            }}
            animate={{
              x: "100%",
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.span>
      )}
    </Link>
  );
}
