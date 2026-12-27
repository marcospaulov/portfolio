"use client";

import { useLocale } from "@components/layout";
import { ParallaxLayer, Reveal } from "@components/motion";
import { ProjectReadmeModal } from "@components/project-readme-modal";
import { Section } from "@components/section";
import {
  SectionHeader,
  SectionHeaderEyebrow,
  SectionHeaderGroup,
  SectionHeaderTitle,
} from "@components/section-header";
import type { GitHubRepo } from "@lib/github";
import { Button, buttonVariants } from "@ui/button";
import { Input } from "@ui/input";
import { Tabs, TabsList, TabsTrigger } from "@ui/tabs";
import { cn } from "cn";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  ExternalLink,
  FolderGit2,
  GitFork,
  RotateCcw,
  Search,
  Star,
  X,
} from "lucide-react";
import Link from "next/link";
import * as React from "react";

export interface ProjectsPageProps {
  username: string;
  repos: GitHubRepo[];
  hasError?: boolean;
}

type SortKey = "recent" | "stars" | "name";

function formatUpdatedDate(isoDate: string, locale: "pt" | "en"): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

function ProjectsPage({
  username,
  repos,
  hasError = false,
}: ProjectsPageProps) {
  const { locale, content } = useLocale();
  const copy = content.projectsPage;
  const projectCopy = content.projects;

  const [query, setQuery] = React.useState("");
  const [selectedLanguage, setSelectedLanguage] = React.useState<string>("all");
  const [selectedTopic, setSelectedTopic] = React.useState<string>("all");
  const [sortBy, setSortBy] = React.useState<SortKey>("recent");
  const [showForks, setShowForks] = React.useState(true);
  const [selectedRepo, setSelectedRepo] = React.useState<GitHubRepo | null>(
    null,
  );
  const [modalOpen, setModalOpen] = React.useState(false);

  const hasForks = React.useMemo(
    () => repos.some((repo) => repo.isFork),
    [repos],
  );

  const languageOptions = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (!showForks && repo.isFork) {
        continue;
      }
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }

    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [repos, showForks]);

  const topicOptions = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (!showForks && repo.isFork) {
        continue;
      }
      for (const topic of repo.topics) {
        counts.set(topic, (counts.get(topic) ?? 0) + 1);
      }
    }

    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
      .slice(0, 12);
  }, [repos, showForks]);

  const filteredRepos = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matched = repos.filter((repo) => {
      if (!showForks && repo.isFork) {
        return false;
      }

      if (selectedLanguage !== "all" && repo.language !== selectedLanguage) {
        return false;
      }

      if (selectedTopic !== "all" && !repo.topics.includes(selectedTopic)) {
        return false;
      }

      if (normalizedQuery) {
        const haystack = [
          repo.name,
          repo.description ?? "",
          repo.language ?? "",
          ...repo.topics,
        ]
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }

      return true;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === "stars") {
        return (
          b.stargazersCount - a.stargazersCount ||
          new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
        );
      }
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
    });
  }, [repos, query, selectedLanguage, selectedTopic, sortBy, showForks]);

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedLanguage !== "all" ||
    selectedTopic !== "all" ||
    !showForks ||
    sortBy !== "recent";

  const handleResetFilters = () => {
    setQuery("");
    setSelectedLanguage("all");
    setSelectedTopic("all");
    setSortBy("recent");
    setShowForks(true);
  };

  const handleOpenRepo = (repo: GitHubRepo) => {
    setSelectedRepo(repo);
    setModalOpen(true);
  };

  const profileUrl = username
    ? `https://github.com/${username}`
    : "https://github.com";

  return (
    <main id="top" className="relative z-10 flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-[1280px] space-y-12 px-5 pt-28 pb-20 sm:px-8 sm:pt-36 md:space-y-16 md:pb-28 lg:px-12">
        {/* Top Breadcrumb + Editorial Hero Header */}
        <Section className="relative space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors duration-[180ms] hover:text-foreground"
            >
              <ArrowLeft className="size-4 transition-transform duration-[180ms] group-hover:-translate-x-0.5" />
              <span>{copy.backHome}</span>
            </Link>

            <a
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "group/profile",
              )}
            >
              <span>{copy.profileLabel}</span>
              <ArrowUpRight className="size-4 transition-transform duration-[180ms] group-hover/profile:translate-x-0.5 group-hover/profile:-translate-y-0.5" />
            </a>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 right-0 -z-10 hidden overflow-x-clip select-none lg:block"
            >
              <ParallaxLayer xRange={-24} yRange={0}>
                <p className="type-ghost leading-none whitespace-nowrap text-ghost">
                  GITHUB
                </p>
              </ParallaxLayer>
            </div>

            <SectionHeader>
              <SectionHeaderGroup>
                <SectionHeaderEyebrow>{copy.eyebrow}</SectionHeaderEyebrow>
                <h1 className="type-display font-heading text-foreground">
                  {copy.title}
                </h1>
              </SectionHeaderGroup>
            </SectionHeader>
          </div>
        </Section>

        {/* Filter & Search Console — Raised Lifted Cream 40px Stadium */}
        <Section
          variant="surface"
          className="space-y-6 shadow-pill"
          aria-label={copy.searchAriaLabel}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:max-w-md">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="text"
                inputMode="search"
                role="searchbox"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchAriaLabel}
                className="pr-11 pl-11"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={copy.resetFilters}
                  className="absolute top-1/2 right-3 inline-flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors duration-[180ms] hover:bg-muted/70 hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            {/* Sort Segmented Tabs + Forks Toggle */}
            <div className="flex flex-wrap items-center gap-3">
              <Tabs
                value={sortBy}
                onValueChange={(value) => setSortBy(value as SortKey)}
              >
                <TabsList variant="segmented" aria-label={copy.sortLabel}>
                  <TabsTrigger value="recent">{copy.sortRecent}</TabsTrigger>
                  <TabsTrigger value="stars">{copy.sortStars}</TabsTrigger>
                  <TabsTrigger value="name">{copy.sortName}</TabsTrigger>
                </TabsList>
              </Tabs>

              {hasForks && (
                <button
                  type="button"
                  aria-pressed={!showForks}
                  onClick={() => setShowForks((prev) => !prev)}
                  className={cn(
                    "inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-[background-color,border-color,color] duration-[180ms]",
                    showForks
                      ? "border-border bg-surface-container text-foreground hover:border-primary"
                      : "border-primary bg-primary text-primary-foreground",
                  )}
                >
                  <GitFork className="size-4" />
                  <span>{showForks ? copy.hideForks : copy.includeForks}</span>
                </button>
              )}
            </div>
          </div>

          {/* Language Filter Pills */}
          {languageOptions.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 border-t border-border pt-5">
              <button
                type="button"
                aria-pressed={selectedLanguage === "all"}
                onClick={() => setSelectedLanguage("all")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium transition-[background-color,border-color,color] duration-[180ms]",
                  selectedLanguage === "all"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface-container text-foreground/80 hover:border-primary hover:text-foreground",
                )}
              >
                <span>{copy.allLanguages}</span>
                <span className="text-xs opacity-70 tabular-nums">
                  {showForks
                    ? repos.length
                    : repos.filter((r) => !r.isFork).length}
                </span>
              </button>

              {languageOptions.map((lang) => {
                const active = selectedLanguage === lang.name;
                return (
                  <button
                    key={lang.name}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      setSelectedLanguage(active ? "all" : lang.name)
                    }
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium transition-[background-color,border-color,color] duration-[180ms]",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-surface-container text-foreground/80 hover:border-primary hover:text-foreground",
                    )}
                  >
                    <span>{lang.name}</span>
                    <span className="text-xs opacity-70 tabular-nums">
                      {lang.count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Optional Topic Filter Pills */}
          {topicOptions.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={selectedTopic === "all"}
                onClick={() => setSelectedTopic("all")}
                className={cn(
                  "inline-flex cursor-pointer items-center rounded-full border px-3.5 py-1 text-xs font-medium transition-[background-color,border-color,color] duration-[180ms]",
                  selectedTopic === "all"
                    ? "border-accent-warm bg-accent-warm/15 text-accent-clay"
                    : "border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground",
                )}
              >
                {copy.allTopics}
              </button>

              {topicOptions.map((topic) => {
                const active = selectedTopic === topic.name;
                return (
                  <button
                    key={topic.name}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      setSelectedTopic(active ? "all" : topic.name)
                    }
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1 rounded-full border px-3.5 py-1 text-xs font-medium transition-[background-color,border-color,color] duration-[180ms]",
                      active
                        ? "border-accent-warm bg-accent-warm/15 text-accent-clay"
                        : "border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground",
                    )}
                  >
                    <span>#{topic.name}</span>
                    <span className="opacity-70 tabular-nums">
                      {topic.count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Live Results Summary Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <p className="type-label text-muted-foreground tabular-nums">
              <span className="font-semibold text-foreground">
                {filteredRepos.length}
              </span>{" "}
              {filteredRepos.length === 1
                ? copy.showingSingular
                : copy.showingPlural}{" "}
              {copy.ofTotal} {repos.length}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-accent-clay transition-colors duration-[180ms] hover:text-foreground"
              >
                <RotateCcw className="size-3.5" />
                <span>{copy.resetFilters}</span>
              </button>
            )}
          </div>
        </Section>

        {/* Repository Cards Grid or Error/Empty State */}
        <Section>
          {hasError && repos.length === 0 ? (
            <div className="flex flex-col items-start gap-5 rounded-[40px] border border-transparent bg-surface p-8 shadow-pill sm:p-12 dark:border-border">
              <div className="inline-flex size-14 items-center justify-center rounded-full bg-surface-container text-foreground shadow-pill">
                <FolderGit2 className="size-6 text-accent-warm-soft" />
              </div>
              <div className="space-y-2">
                <SectionHeaderTitle>{copy.apiErrorTitle}</SectionHeaderTitle>
                <p className="max-w-[56ch] type-body text-muted-foreground">
                  {copy.apiErrorDescription}
                </p>
              </div>
              <a
                href={profileUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({
                  variant: "default",
                  size: "default",
                })}
              >
                <span>{copy.profileLabel}</span>
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          ) : filteredRepos.length === 0 ? (
            <div className="flex flex-col items-center gap-5 rounded-[40px] border border-transparent bg-surface px-6 py-16 text-center shadow-pill sm:px-12 dark:border-border">
              <div className="inline-flex size-14 items-center justify-center rounded-full bg-surface-container text-foreground shadow-pill">
                <Search className="size-6 text-accent-warm" />
              </div>
              <div className="space-y-2">
                <h2 className="type-card-title font-heading text-foreground">
                  {copy.emptyTitle}
                </h2>
                <p className="mx-auto max-w-[46ch] type-body text-muted-foreground">
                  {copy.emptyDescription}
                </p>
              </div>
              <Button
                type="button"
                variant="default"
                size="sm"
                onClick={handleResetFilters}
              >
                <RotateCcw className="size-4" />
                <span>{copy.resetFilters}</span>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredRepos.map((repo, index) => {
                const updatedDate = formatUpdatedDate(repo.pushedAt, locale);

                return (
                  <Reveal key={repo.id} delay={Math.min(index, 8) * 45}>
                    <article className="group/repo-card relative flex h-full flex-col justify-between gap-6 rounded-[40px] border border-transparent bg-surface p-7 shadow-pill transition-[transform,box-shadow,border-color] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-halo sm:p-8 dark:border-border">
                      {/* Stretched accessible button making the full card open the README modal */}
                      <button
                        type="button"
                        onClick={() => handleOpenRepo(repo)}
                        aria-label={`${repo.name}: ${copy.openReadmeHint}`}
                        className="absolute inset-0 z-10 cursor-pointer rounded-[40px] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      />

                      <div className="space-y-4">
                        {/* Top Metadata Row */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="type-eyebrow inline-flex items-center gap-2 text-foreground">
                              <span
                                aria-hidden="true"
                                className="size-1.5 rounded-full bg-accent-warm"
                              />
                              <span>
                                {repo.language ?? projectCopy.fallbackCategory}
                              </span>
                            </p>

                            {repo.isFork && (
                              <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                                {copy.forkBadge}
                              </span>
                            )}
                            {repo.isArchived && (
                              <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                                {copy.archivedBadge}
                              </span>
                            )}
                          </div>

                          <div className="relative z-20 flex shrink-0 items-center gap-1.5">
                            {repo.homepage && (
                              <a
                                href={repo.homepage}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`${repo.name}: ${projectCopy.liveDemoLabel}`}
                                className={buttonVariants({
                                  variant: "satellite",
                                  size: "icon-xs",
                                })}
                              >
                                <ExternalLink className="size-3.5" />
                              </a>
                            )}
                            <a
                              href={repo.htmlUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${repo.name}: ${copy.openGitHubAria}`}
                              className={buttonVariants({
                                variant: "satellite",
                                size: "icon-xs",
                              })}
                            >
                              <ArrowUpRight className="size-4" />
                            </a>
                          </div>
                        </div>

                        {/* Title & Description */}
                        <div className="space-y-2.5">
                          <h2 className="type-card-title font-heading break-words text-foreground transition-colors duration-[180ms] group-hover/repo-card:text-accent-clay">
                            {repo.name}
                          </h2>
                          <p className="line-clamp-3 type-body text-muted-foreground">
                            {repo.description ?? projectCopy.emptyDescription}
                          </p>
                        </div>

                        {/* Topics */}
                        {repo.topics.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {repo.topics.slice(0, 4).map((topic) => (
                              <span
                                key={topic}
                                className="rounded-full bg-background px-3 py-1 text-xs font-medium text-foreground/75"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Card Footer: Stats + Read README Cue */}
                      <div className="space-y-3 border-t border-border pt-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted-foreground tabular-nums">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1">
                              <Star className="size-3.5 text-accent-warm" />
                              {repo.stargazersCount}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="size-3.5" />
                              {repo.forksCount}
                            </span>
                          </div>

                          {updatedDate && (
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="size-3.5" />
                              {updatedDate}
                            </span>
                          )}
                        </div>

                        <div className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-[180ms] group-hover/repo-card:text-accent-clay">
                          <BookOpen className="size-4 text-accent-warm" />
                          <span>{copy.openReadmeHint}</span>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </Section>
      </div>

      {/* Repository README Modal */}
      <ProjectReadmeModal
        repo={selectedRepo}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </main>
  );
}

export { ProjectsPage };
