import type { NavItem } from "@/types";

export const primaryNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Our Products", href: "/products" },
  { label: "Contact Us", href: "/contact" },
];

export const footerNavigation = {
  company: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact Us", href: "/contact" },
  ],
  capabilities: [
    { label: "Services", href: "/services" },
    { label: "Industry Solutions", href: "/solutions" },
    { label: "Our Products", href: "/products" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};
