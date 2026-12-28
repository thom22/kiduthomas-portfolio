import projectsJson from '../data/projects.json';
import experienceJson from '../data/experience.json';
import profileJson from '../data/profile.json';
import publicationsJson from '../data/publications.json';
import skillMapJson from '../data/skillmap.json';

export type Link = { label: string; url: string };

export type Project = {
  slug: string;
  title: string;
  org: string;
  period: string;
  summary: string;
  highlight: string;
  categories: string[];
  tags: string[];
  cover: string | null;
  coverAlt?: string;
  gallery: string[];
  featured: number | null;
  /** true = listed in the compact "More projects" list on /works instead of the main grid. */
  more: boolean;
  confidential: boolean;
  problem: string;
  approach: string[];
  stack: string[];
  results: string[];
  links: Link[];
  note?: string;
};

export type Experience = {
  id: string;
  role: string;
  org: string;
  location: string;
  period: string;
  image?: string;
  imageAlt?: string;
  /** Show the whole image at its own shape instead of cropping it to the shared frame. */
  imageFull?: boolean;
  /** Animated WebP in src/assets/experience, with a matching "<name>-still" image. */
  animation?: string;
  animationAlt?: string;
  summary: string;
  highlights: string[];
  tags: string[];
};

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  status: string;
  url: string | null;
};

export const projects = projectsJson as Project[];
export const experience = experienceJson as Experience[];
export const profile = profileJson;
export const publications = publicationsJson as Publication[];
export const skillMap = skillMapJson as { skill: string; experience: string[]; projects: string[] }[];

export const featuredProjects = projects
  .filter((p) => p.featured !== null)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

/** Filter buttons on the Works page, in this order. */
export const categories = ['Healthcare AI', 'Computer Vision', 'LLM / Agents', 'Industry ML', 'Research'];

export const categoryId = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, '-');
