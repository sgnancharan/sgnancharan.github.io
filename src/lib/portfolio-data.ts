import fs from "node:fs";
import path from "node:path";

export interface ProfileData {
  name: string;
  username: string;
  bio: string;
  education: {
    institution: string;
    source: string;
  };
  location: string;
  avatar: string;
  links: {
    github: string;
    linkedin: string;
    email: string;
  };
  sections: {
    resume: boolean;
    certificates: boolean;
    awards: boolean;
    photoGallery: boolean;
  };
  linkedinVerification?: string;
}

export interface RawProject {
  id: string;
  title: string;
  description: string;
  source: string;
  status: string;
  repository?: string;
  demo?: string;
  visualDirection?: string;
}

export interface CuratedProject extends RawProject {
  category: "ai" | "sys" | "web";
  role: string;
  tech: string[];
  disclaimer?: string;
}

export interface GitHubRepoEntry {
  name: string;
  full_name: string;
  html_url: string;
  visibility: string;
  default_branch?: string;
  description?: string | null;
  language?: string | null;
  updated_at?: string | null;
}

export interface GitHubCatalog {
  owner: string;
  source: string;
  snapshotDate?: string;
  syncedAt?: string;
  repositories: GitHubRepoEntry[];
}

const EXCLUDED_REPOS = new Set([
  "jaldi-5",
  "sgnancharan",
  "my-portfolio",
  "ganesh-the-festival-quest",
]);

const PRIORITY_IDS = [
  "arya",
  "submitsafe",
  "mediguide",
  "paid-by-pixels",
  "marauder",
  "openwrt",
  "arh",
  "ganesh",
  "little-listen",
] as const;

const PROJECT_DETAILS: Record<
  string,
  { category: "ai" | "sys" | "web"; role: string; tech: string[]; disclaimer?: string }
> = {
  arya: {
    category: "ai",
    role: "Creator · local voice & automation",
    tech: ["Wake phrases", "Local Qwen", "Home Assistant (WIP)"],
  },
  submitsafe: {
    category: "ai",
    role: "Creator · full-stack & verification backend",
    tech: ["Next.js 16", "Supabase Edge + RLS", "Gemini + SerpApi", "40/30/30 scoring"],
  },
  mediguide: {
    category: "ai",
    role: "Builder · college hackathon prototype",
    tech: ["Local MedGemma", "Multilingual explanations", "Medicine ID"],
    disclaimer: "Hackathon prototype only — not a clinical product, no dosage advice.",
  },
  marauder: {
    category: "sys",
    role: "Hardware build & authorized testing",
    tech: ["ESP-WROOM-32", "Upstream Marauder firmware", "Authorized Wi-Fi testing"],
    disclaimer:
      "Built on ESP-WROOM-32 using upstream ESP32 Marauder firmware; I do not claim firmware authorship.",
  },
  openwrt: {
    category: "sys",
    role: "Hardware recovery & OpenWrt AP setup",
    tech: ["MediaTek MT7981B", "ESP32 UART", "OpenWrt + LuCI", "Wi-Fi 6 AP"],
    disclaimer:
      "Research and firmware modification performed strictly on my own hardware; no credentials, device IDs, or private network details exposed.",
  },
  arh: {
    category: "ai",
    role: "Backend developer & event coordination",
    tech: ["Evaluation backend", "Event platform", "Coordination"],
  },
  ganesh: {
    category: "web",
    role: "Backgrounds, photo mode & lighting fixes",
    tech: ["2.5D festival game", "Background art", "Photo mode & lighting"],
  },
  "paid-by-pixels": {
    category: "web",
    role: "Creator · studio site & PDF engine",
    tech: ["React 19 + Vite", "GSAP + Three.js", "Tailwind CSS v4", "A4 PDF generator"],
  },
  "little-listen": {
    category: "web",
    role: "Frontend builder",
    tech: ["Topic submission", "Audio playback", "Configurable webhook"],
  },
  launch: {
    category: "web",
    role: "Creator · previous portfolio scene",
    tech: ["Three.js", "Aerospace simulation", "Next.js"],
  },
  homelab: {
    category: "sys",
    role: "Systems & host administrator",
    tech: ["Debian 13 Trixie", "MBR boot recovery", "Self-hosted Jellyfin"],
  },
  swarm: {
    category: "sys",
    role: "Container & isolation practice",
    tech: ["Docker", "Docker Swarm", "Service isolation"],
  },
  moviestream: {
    category: "web",
    role: "Web app builder",
    tech: ["Discovery UI", "Language & genre filters", "Provider info"],
  },
  onyx: {
    category: "web",
    role: "Web builder",
    tech: ["Local tech services UI", "Estimator"],
  },
  orv: {
    category: "web",
    role: "Frontend & export builder",
    tech: ["Character creator", "Illustrated card export"],
  },
};

function isExcludedRepoName(name: string): boolean {
  const lower = name.trim().toLowerCase();
  if (!lower) return true;
  if (lower.includes("jaldi-5")) return true;
  return EXCLUDED_REPOS.has(lower);
}

function readJsonFile<T>(relativePath: string): T {
  const fullPath = path.join(process.cwd(), "public", "data", relativePath);
  const raw = fs.readFileSync(fullPath, "utf8");
  return JSON.parse(raw) as T;
}

export type ProjectAreaKey = "web" | "ai" | "infra" | "backend" | "hardware";

export interface AreaCountEntry {
  key: ProjectAreaKey;
  label: string;
  count: number;
  color: string;
  projects: string[];
}

export interface TimelineMilestone {
  id: string;
  dateLabel: string;
  sortKey: number;
  title: string;
  detail: string;
  kind: "repo" | "stage";
  color: string;
  url?: string;
}

const AREA_MAP: Record<string, ProjectAreaKey> = {
  arya: "ai",
  submitsafe: "backend",
  mediguide: "ai",
  arh: "backend",
  "paid-by-pixels": "web",
  ganesh: "web",
  "little-listen": "web",
  launch: "web",
  moviestream: "web",
  onyx: "web",
  orv: "web",
  homelab: "infra",
  swarm: "infra",
  marauder: "hardware",
  openwrt: "hardware",
};

const AREA_META: ReadonlyArray<{
  key: ProjectAreaKey;
  label: string;
  color: string;
}> = [
  { key: "web", label: "Web Development", color: "#F4D36C" },
  { key: "ai", label: "AI / ML", color: "#2949DB" },
  { key: "infra", label: "Infrastructure", color: "#8FE3C0" },
  { key: "backend", label: "Backend", color: "#EC573B" },
  { key: "hardware", label: "Embedded Hardware", color: "#22211F" },
];

export function loadPortfolioData() {
  const profile = readJsonFile<ProfileData>("profile.json");
  const projectsJson = readJsonFile<{ projects: RawProject[]; note?: string }>(
    "projects.json"
  );
  const githubCatalog = readJsonFile<GitHubCatalog>("github-repositories.json");

  const curatedAll: CuratedProject[] = projectsJson.projects
    .filter((p) => !isExcludedRepoName(p.id) && !isExcludedRepoName(p.title))
    .map((p) => ({
      ...p,
      category: PROJECT_DETAILS[p.id]?.category ?? "web",
      role: PROJECT_DETAILS[p.id]?.role ?? "Creator",
      tech: PROJECT_DETAILS[p.id]?.tech ?? [],
      disclaimer: PROJECT_DETAILS[p.id]?.disclaimer,
    }));

  const featuredProjects: CuratedProject[] = PRIORITY_IDS.map((id) =>
    curatedAll.find((p) => p.id === id)
  ).filter((p): p is CuratedProject => Boolean(p));

  const prioritySet = new Set<string>(PRIORITY_IDS);
  const secondaryProjects = curatedAll.filter((p) => !prioritySet.has(p.id));

  const curatedRepoUrls = new Set(
    curatedAll
      .map((p) => p.repository?.toLowerCase().replace(/\/+$/, ""))
      .filter((u): u is string => Boolean(u))
  );

  const safeRepositories = (githubCatalog.repositories ?? [])
    .filter((repo) => {
      if (!repo || typeof repo.name !== "string") return false;
      if (isExcludedRepoName(repo.name)) return false;
      if (repo.visibility && repo.visibility !== "public") return false;
      return true;
    })
    .map((repo) => {
      const normalizedUrl = repo.html_url.toLowerCase().replace(/\/+$/, "");
      return {
        ...repo,
        alreadyCurated: curatedRepoUrls.has(normalizedUrl),
      };
    });

  // Strict single-bucket assignment: zero double-counting across curated projects
  const areaBuckets: Record<ProjectAreaKey, string[]> = {
    web: [],
    ai: [],
    infra: [],
    backend: [],
    hardware: [],
  };
  curatedAll.forEach((p) => {
    const key =
      AREA_MAP[p.id] ??
      (p.category === "ai" ? "ai" : p.category === "sys" ? "infra" : "web");
    areaBuckets[key].push(p.title);
  });

  const areaBreakdown: AreaCountEntry[] = AREA_META.map((meta) => ({
    key: meta.key,
    label: meta.label,
    count: areaBuckets[meta.key].length,
    color: meta.color,
    projects: areaBuckets[meta.key],
  })).filter((entry) => entry.count > 0);

  const repoColors = ["#2949DB", "#EC573B", "#F4D36C", "#8FE3C0", "#7D92FF", "#CF7053"];
  const datedRepoMilestones: TimelineMilestone[] = safeRepositories
    .filter((r) => Boolean(r.updated_at))
    .map((r, idx) => {
      const d = new Date(r.updated_at as string);
      const yr = d.getUTCFullYear();
      const mo = d.getUTCMonth() + 1;
      const monthNames = [
        "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
        "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
      ];
      return {
        id: r.name,
        dateLabel: `${monthNames[mo - 1]} ${yr}`,
        sortKey: yr * 100 + mo,
        title: r.name,
        detail:
          r.description ??
          `${r.language ?? "Repository"} public build on GitHub`,
        kind: "repo" as const,
        color: repoColors[idx % repoColors.length],
        url: r.html_url,
      };
    })
    .sort((a, b) => a.sortKey - b.sortKey);

  return {
    profile,
    featuredProjects,
    secondaryProjects,
    projectsNote: projectsJson.note ?? "",
    numbersStats: {
      totalCurated: curatedAll.length,
      publicRepoCount: safeRepositories.length,
      areaBreakdown,
      datedRepoMilestones,
    },
    githubCatalog: {
      owner: githubCatalog.owner,
      source: githubCatalog.source,
      updatedLabel: githubCatalog.syncedAt ?? githubCatalog.snapshotDate ?? "",
      repositories: safeRepositories,
    },
  };
}
