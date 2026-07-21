import type { NavigationItem } from "@/app/types/navigation";

export const navigation: NavigationItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Website Development",
        href: "/services/web-development",
      },
      {
        label: "Mobile Application Development",
        href: "/services/mobile-development",
      },
      {
        label: "SEO / SMO / Campaign Management",
        href: "/services/digital-marketing",
      },
      {
        label: "Branding / Graphics / Logo / Brochure",
        href: "/services/branding",
      },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
  },
];
