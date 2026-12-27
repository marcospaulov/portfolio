import { cacheLife, cacheTag } from "next/cache";

const GITHUB_API_BASE = "https://api.github.com";
const REPO_NAME_PATTERN = /^[A-Za-z0-9._-]+$/;
const BRANCH_PATTERN = /^[A-Za-z0-9._/-]+$/;

export interface GitHubRepo {
  id: number;
  name: string;
  fullName: string;
  owner: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazersCount: number;
  forksCount: number;
  defaultBranch: string;
  isFork: boolean;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
}

export interface GitHubReposResult {
  username: string;
  repos: GitHubRepo[];
  source: "github" | "fallback";
  error?: string;
}

export type GitHubReadmeResult =
  | {
      status: "ok";
      owner: string;
      repo: string;
      content: string;
      defaultBranch: string;
      readmePath: string;
      htmlUrl: string;
    }
  | {
      status: "not_found";
      owner: string;
      repo: string;
      htmlUrl: string;
    }
  | {
      status: "invalid";
      message: string;
    }
  | {
      status: "error";
      owner: string;
      repo: string;
      htmlUrl: string;
      message: string;
    };

interface GitHubApiRepo {
  id: number;
  name: string;
  full_name: string;
  owner?: {
    login?: string;
  };
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  default_branch: string;
  fork: boolean;
  archived: boolean;
  private: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string | null;
}

interface GitHubApiReadme {
  content?: string;
  encoding?: string;
  path?: string;
  html_url?: string;
  download_url?: string | null;
}

export function getGitHubUsername(): string {
  return process.env.GITHUB_USERNAME?.trim() ?? "";
}

function getGitHubHeaders(accept = "application/vnd.github+json"): HeadersInit {
  const headers: Record<string, string> = {
    Accept: accept,
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "marcospaulov-portfolio",
  };

  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

function normalizeHomepageUrl(raw: string | null): string | null {
  if (!raw) {
    return null;
  }

  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }

  const candidate =
    trimmed.startsWith("http://") || trimmed.startsWith("https://")
      ? trimmed
      : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return null;
  }

  return null;
}

function mapApiRepo(repo: GitHubApiRepo, fallbackOwner: string): GitHubRepo {
  return {
    id: repo.id,
    name: repo.name,
    fullName: repo.full_name,
    owner: repo.owner?.login ?? fallbackOwner,
    description: repo.description?.trim() ? repo.description.trim() : null,
    htmlUrl: repo.html_url,
    homepage: normalizeHomepageUrl(repo.homepage),
    language: repo.language ?? null,
    topics: Array.isArray(repo.topics) ? repo.topics : [],
    stargazersCount: repo.stargazers_count ?? 0,
    forksCount: repo.forks_count ?? 0,
    defaultBranch: repo.default_branch || "main",
    isFork: Boolean(repo.fork),
    isArchived: Boolean(repo.archived),
    createdAt: repo.created_at,
    updatedAt: repo.updated_at,
    pushedAt: repo.pushed_at ?? repo.updated_at,
  };
}

function extractBranchFromDownloadUrl(
  downloadUrl: string | null | undefined,
  fallbackBranch: string,
): string {
  if (!downloadUrl) {
    return fallbackBranch;
  }

  try {
    const parsed = new URL(downloadUrl);
    if (parsed.hostname !== "raw.githubusercontent.com") {
      return fallbackBranch;
    }

    // Path shape: /{owner}/{repo}/{branch}/{...filePath}
    const segments = parsed.pathname.split("/").filter(Boolean);
    if (segments.length >= 4 && segments[2]) {
      return decodeURIComponent(segments[2]);
    }
  } catch {
    return fallbackBranch;
  }

  return fallbackBranch;
}

async function fetchPublicReposCached(
  username: string,
): Promise<GitHubReposResult> {
  "use cache";
  cacheLife("hours");
  cacheTag("github-repos", `github-repos-${username}`);

  const allRepos: GitHubRepo[] = [];

  try {
    for (let page = 1; page <= 2; page += 1) {
      const url = `${GITHUB_API_BASE}/users/${encodeURIComponent(username)}/repos?type=owner&sort=pushed&direction=desc&per_page=100&page=${page}`;
      const response = await fetch(url, {
        headers: getGitHubHeaders(),
      });

      if (!response.ok) {
        return {
          username,
          repos: [],
          source: "fallback",
          error: `GitHub API returned ${response.status}`,
        };
      }

      const payload = (await response.json()) as unknown;
      if (!Array.isArray(payload)) {
        return {
          username,
          repos: [],
          source: "fallback",
          error: "Unexpected GitHub API response format",
        };
      }

      const pageRepos = (payload as GitHubApiRepo[])
        .filter((repo) => !repo.private)
        .map((repo) => mapApiRepo(repo, username));

      allRepos.push(...pageRepos);

      if (payload.length < 100) {
        break;
      }
    }

    allRepos.sort(
      (a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime(),
    );

    return {
      username,
      repos: allRepos,
      source: "github",
    };
  } catch (error) {
    return {
      username,
      repos: [],
      source: "fallback",
      error:
        error instanceof Error
          ? error.message
          : "Failed to reach GitHub REST API",
    };
  }
}

export async function getPublicRepos(): Promise<GitHubReposResult> {
  const username = getGitHubUsername();
  if (!username) {
    return {
      username: "",
      repos: [],
      source: "fallback",
      error: "GITHUB_USERNAME environment variable is not set",
    };
  }

  return fetchPublicReposCached(username);
}

export async function getLatestPublicRepos(count = 2): Promise<GitHubRepo[]> {
  const { username, repos } = await getPublicRepos();
  if (repos.length === 0) {
    return [];
  }

  const normalizedOwner = username.toLowerCase();
  const originalRepos = repos.filter(
    (repo) =>
      !repo.isFork &&
      !repo.isArchived &&
      repo.name.toLowerCase() !== normalizedOwner,
  );

  if (originalRepos.length >= count) {
    return originalRepos.slice(0, count);
  }

  const fallbackPool = repos.filter(
    (repo) => repo.name.toLowerCase() !== normalizedOwner,
  );

  return (fallbackPool.length > 0 ? fallbackPool : repos).slice(0, count);
}

async function fetchRepoReadmeCached(
  username: string,
  repoName: string,
  fallbackBranch: string,
): Promise<GitHubReadmeResult> {
  "use cache";
  cacheLife("hours");
  cacheTag("github-readme", `github-readme-${username}-${repoName}`);

  const repoHtmlUrl = `https://github.com/${username}/${repoName}`;

  try {
    const url = `${GITHUB_API_BASE}/repos/${encodeURIComponent(username)}/${encodeURIComponent(repoName)}/readme`;
    const response = await fetch(url, {
      headers: getGitHubHeaders("application/vnd.github+json"),
    });

    if (response.status === 404) {
      return {
        status: "not_found",
        owner: username,
        repo: repoName,
        htmlUrl: repoHtmlUrl,
      };
    }

    if (!response.ok) {
      return {
        status: "error",
        owner: username,
        repo: repoName,
        htmlUrl: repoHtmlUrl,
        message: `GitHub API returned ${response.status}`,
      };
    }

    const payload = (await response.json()) as GitHubApiReadme;
    const rawContent =
      payload.encoding === "base64" && typeof payload.content === "string"
        ? Buffer.from(payload.content, "base64").toString("utf-8")
        : typeof payload.content === "string"
          ? payload.content
          : "";

    if (!rawContent.trim()) {
      return {
        status: "not_found",
        owner: username,
        repo: repoName,
        htmlUrl: payload.html_url ?? repoHtmlUrl,
      };
    }

    const resolvedBranch = extractBranchFromDownloadUrl(
      payload.download_url,
      fallbackBranch,
    );

    return {
      status: "ok",
      owner: username,
      repo: repoName,
      content: rawContent,
      defaultBranch: resolvedBranch,
      readmePath: payload.path ?? "README.md",
      htmlUrl: payload.html_url ?? repoHtmlUrl,
    };
  } catch (error) {
    return {
      status: "error",
      owner: username,
      repo: repoName,
      htmlUrl: repoHtmlUrl,
      message:
        error instanceof Error
          ? error.message
          : "Failed to fetch repository README",
    };
  }
}

export async function getRepoReadme(
  repoName: string,
  defaultBranch = "main",
): Promise<GitHubReadmeResult> {
  const cleanRepo = repoName.trim();
  if (!REPO_NAME_PATTERN.test(cleanRepo) || cleanRepo.includes("..")) {
    return {
      status: "invalid",
      message: "Invalid repository name",
    };
  }

  const cleanBranch =
    defaultBranch &&
    BRANCH_PATTERN.test(defaultBranch) &&
    !defaultBranch.includes("..")
      ? defaultBranch
      : "main";

  const username = getGitHubUsername();
  if (!username) {
    return {
      status: "error",
      owner: "",
      repo: cleanRepo,
      htmlUrl: "https://github.com",
      message: "GITHUB_USERNAME environment variable is not set",
    };
  }

  return fetchRepoReadmeCached(username, cleanRepo, cleanBranch);
}
