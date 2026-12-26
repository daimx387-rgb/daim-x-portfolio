export interface NavItem {
  label: string;
  href: string;
}

export const navbarConfig: NavItem[] = [
  {
    label: "Work",
    href: "/work-experience",
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "Services",
    href: "/services",
  },
  {
    label: "Resume",
    href: "/resume",
  },
];
