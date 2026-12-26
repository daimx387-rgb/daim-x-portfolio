export interface Project {
  title: string;
  description: string;
  image?: string;
  video?: string;
  link?: string;
  technologies: string[];
  github?: string;
  live?: string;
  slug: string;
  isWorking: boolean;
  status: ProjectStatus;
}

export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "archived"
  | "working-prototype"
  | "in-development"
  | "concept-prd";

export interface ProjectCaseStudyFrontmatter {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  live: string;
  timeline: string;
  role: string;
  team?: string;
  status: ProjectStatus;
  featured: boolean;
  challenges?: string[];
  learnings?: string[];
  isPublished: boolean;
}

export interface ProjectCaseStudy {
  slug: string;
  frontmatter: ProjectCaseStudyFrontmatter;
  content: string;
}

export interface ProjectCaseStudyPreview {
  slug: string;
  frontmatter: ProjectCaseStudyFrontmatter;
}
