export type ProjectCategory =
  | "edge-ai"
  | "simulation"
  | "web-app"
  | "embedded"
  | "api-backend"
  | "dashboard"
  | "mobile-app"
  | "tool";

export interface ProjectScreenshot {
  url: string;
  title: string;
  caption: string;
}

export interface ProjectOfficialSite {
  url: string;
  label: string;
  tagline: string;
  intro: string;
  /** Short status chips, e.g. "Android · Beta" */
  statusBadges: string[];
  download?: { label: string; url: string; note: string };
  pillars: { title: string; subtitle: string; description: string; points: string[]; imageUrl?: string }[];
  comparison?: { without: string[]; withApp: string[] };
  privacy?: { headline: string; points: { title: string; description: string }[] };
  shop?: { title: string; description: string };
}

export interface ProjectItem {
  slug: string;
  title: string;
  status?: string;
  summary: string;
  fullDescription: string;
  takeaways?: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured: boolean;
  order: number;
  tags: string[];
  liveUrl?: string;
  /** Custom label for the live URL button (defaults to "Live Demo") */
  liveLabel?: string;
  officialSite?: ProjectOfficialSite;
  repoUrl?: string;
  repoUrls?: { label: string; url: string }[];
  devpostUrl?: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  screenshots?: ProjectScreenshot[];
  screenshotAspect?: "portrait" | "landscape";
  architectureHighlights: string[];
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
}
