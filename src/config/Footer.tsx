export const footerConfig = {
  developer: "Daim X",
  copyright: "All rights reserved.",
};

export interface FooterNavItem {
  label: string;
  href: string;
}

export const footerNavLinks: FooterNavItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work-experience" },
  { label: "Resume", href: "/resume" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
];
