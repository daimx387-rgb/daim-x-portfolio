import { Mail } from "lucide-react";

import Github from "@/components/svgs/Github";
import LinkedIn from "@/components/svgs/LinkedIn";
import X from "@/components/svgs/X";

export const heroConfig = {
  brandName: "DAIM X",
  name: "Daim",
  title: "A Full Stack Engineer",
  rotatingTitles: ["Engineer", "Developer", "Product Developer"],
  avatar: "/assets/daim-x-avatar.png",
  location: "24, Pakistan",
  bio: "Building scalable web products today, exploring the AI-driven internet of tomorrow.",
};

export const socialLinks = [
  {
    name: "X",
    href: "https://x.com/daimxaistartup",
    icon: X,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/daim-x/",
    icon: LinkedIn,
  },
  {
    name: "Github",
    href: "https://github.com/daimx387-rgb",
    icon: Github,
  },
  {
    name: "Email",
    label: "Daim",
    href: "mailto:daimx387@gmail.com",
    icon: Mail,
  },
];
