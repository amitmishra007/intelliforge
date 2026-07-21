"use client";

import { LayoutGroup } from "framer-motion";
import { Home, Users, Mail } from "lucide-react";

import NavLink from "./NavLink";
import ServicesDropdown from "./ServicesDropdown";

export default function DesktopNav() {
  return (
    <LayoutGroup>
      <nav
        className="
          hidden
          items-center
          rounded-full
          border
          border-border/60
          bg-background/40
          p-1.5
          backdrop-blur-xl
          md:flex
        "
      >
        <NavLink href="/" icon={Home}>
          Home
        </NavLink>

        <NavLink href="/about" icon={Users}>
          About
        </NavLink>

        <ServicesDropdown />

        <NavLink href="/contact" icon={Mail}>
          Contact
        </NavLink>
      </nav>
    </LayoutGroup>
  );
}
