export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  role?: string;
  url?: string;
  repository?: string;
};

export const fallbackProjects: Project[] = [
  {
    slug: "jemimah-and-associates",
    title: "Jemimah & Associates",
    category: "Business website",
    summary: "A public website for Jemimah & Associates. Visit the live site or browse its source repository.",
    stack: [],
    role: "Built independently by Elizabeth Maina.",
    url: "https://jemimahandassociates.com/",
    repository: "https://github.com/liz988483-code/jemimah-johnson-webapp",
  },
  {
    slug: "mentalmessage-africa",
    title: "MentalMessage Africa",
    category: "Application project",
    summary: "An application project published as MentalMessage Africa. Browse the repository for implementation and feature details.",
    stack: [],
    role: "Built by Elizabeth Maina.",
    repository: "https://github.com/liz988483-code/mentalmessageafrica",
  },
  {
    slug: "gpcm",
    title: "GPCM",
    category: "Church website",
    summary: "Website for Grace and Power Church. Visit the live site or browse the source repository.",
    stack: [],
    role: "Built by Elizabeth Maina.",
    url: "https://graceandpowerchurch.co.ke/",
    repository: "https://github.com/liz988483-code/gpcm",
  },
];

const API_URL = process.env.API_URL || "http://localhost:4000";

export async function getProjects(): Promise<Project[] | null> {
  try {
    const res = await fetch(`${API_URL}/api/projects`, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as Project[];
  } catch {
    return null;
  }
}
