"use client";

import { useLocale } from "@components/layout";
import { ReadmeMarkdown } from "@components/readme-markdown";
import type { GitHubReadmeResult, GitHubRepo } from "@lib/github";
import { Button, buttonVariants } from "@ui/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@ui/dialog";
import { cn } from "cn";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  ExternalLink,
  FileX2,
  GitFork,
  RefreshCw,
  Star,
} from "lucide-react";
import * as React from "react";

const readmeCache = new Map<string, GitHubReadmeResult>();

export interface ProjectReadmeModalProps {
  repo: GitHubRepo | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Optional preloaded README payload (useful for stories and tests). */
  initialReadme?: GitHubReadmeResult | null;
}

function formatShortDate(isoDate: string, locale: "pt" | "en"): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }

  return new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

function ReadmeSkeleton({ label }: { label: string }) {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="space-y-6 rounded-[20px] border border-border bg-surface p-6 sm:p-8"
    >
      <div className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
        <BookOpen className="size-4 animate-pulse text-accent-warm" />
        <span>{label}</span>
      </div>
      <div className="space-y-3">
        <div className="h-7 w-2/5 animate-pulse rounded-full bg-muted" />
        <div className="h-4 w-full animate-pulse rounded-full bg-muted/70" />
        <div className="h-4 w-11/12 animate-pulse rounded-full bg-muted/70" />
        <div className="h-4 w-4/5 animate-pulse rounded-full bg-muted/70" />
      </div>
      <div className="h-28 w-full animate-pulse rounded-[20px] bg-muted/60" />
      <div className="space-y-2.5">
        <div className="h-5 w-1/3 animate-pulse rounded-full bg-muted" />
        <div className="h-4 w-full animate-pulse rounded-full bg-muted/70" />
        <div className="h-4 w-3/4 animate-pulse rounded-full bg-muted/70" />
      </div>
    </div>
  );
}

function ProjectReadmeModal({
  repo,
  open,
  onOpenChange,
  initialReadme = null,
}: ProjectReadmeModalProps) {
  const { locale, content } = useLocale();
  const copy = content.readmeModal;
  const [state, setState] = React.useState<{
    status: "idle" | "loading" | "ready";
    result: GitHubReadmeResult | null;
  }>({
    status: initialReadme ? "ready" : "idle",
    result: initialReadme,
  });
  const [attempt, setAttempt] = React.useState(0);

  const cacheKey = repo
    ? `${repo.owner}/${repo.name}@${repo.defaultBranch}`
    : null;

  React.useEffect(() => {
    if (!open || !repo || !cacheKey) {
      return;
    }

    if (initialReadme) {
      setState({ status: "ready", result: initialReadme });
      return;
    }

    const cached = readmeCache.get(cacheKey);
    if (cached && attempt === 0) {
      setState({ status: "ready", result: cached });
      return;
    }

    const controller = new AbortController();
    setState({ status: "loading", result: null });

    async function loadReadme() {
      if (!repo || !cacheKey) {
        return;
      }

      try {
        const query = new URLSearchParams({ branch: repo.defaultBranch });
        const response = await fetch(
          `/api/github/readme/${encodeURIComponent(repo.name)}?${query.toString()}`,
          { signal: controller.signal },
        );

        const data = (await response.json()) as GitHubReadmeResult;
        if (controller.signal.aborted) {
          return;
        }

        if (data.status === "ok" || data.status === "not_found") {
          readmeCache.set(cacheKey, data);
        }

        setState({ status: "ready", result: data });
      } catch {
        if (controller.signal.aborted) {
          return;
        }

        setState({
          status: "ready",
          result: {
            status: "error",
            owner: repo.owner,
            repo: repo.name,
            htmlUrl: repo.htmlUrl,
            message: "Network request failed",
          },
        });
      }
    }

    void loadReadme();

    return () => {
      controller.abort();
    };
  }, [open, repo, cacheKey, attempt, initialReadme]);

  const handleRetry = () => {
    if (cacheKey) {
      readmeCache.delete(cacheKey);
    }
    setAttempt((current) => current + 1);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={copy.close}>
        {repo && (
          <>
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <p className="type-eyebrow inline-flex items-center gap-2 text-foreground">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent-warm"
                  />
                  <span>{repo.language ?? copy.eyebrow}</span>
                </p>

                <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted-foreground tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Star className="size-3.5 text-accent-warm" />
                    <span>
                      {repo.stargazersCount} {copy.starsLabel}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="size-3.5" />
                    <span>
                      {repo.forksCount} {copy.forksLabel}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="size-3.5" />
                    <span>
                      {copy.updatedLabel}{" "}
                      {formatShortDate(repo.pushedAt, locale)}
                    </span>
                  </span>
                </div>
              </div>

              <DialogTitle className="break-words">{repo.name}</DialogTitle>

              <DialogDescription className="sr-only">
                {repo.description ?? copy.defaultDescription}
              </DialogDescription>
            </DialogHeader>

            <DialogBody className="space-y-5">
              <div className="space-y-3">
                <p className="max-w-[68ch] type-body text-muted-foreground">
                  {repo.description ?? copy.defaultDescription}
                </p>

                {repo.topics.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {repo.topics.slice(0, 8).map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-border bg-surface-container px-3 py-1 text-xs font-medium text-foreground/80"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {state.status === "loading" || state.status === "idle" ? (
                <ReadmeSkeleton label={copy.loading} />
              ) : state.result?.status === "ok" ? (
                <div className="rounded-[20px] border border-border bg-surface p-6 sm:p-8">
                  <ReadmeMarkdown
                    content={state.result.content}
                    owner={state.result.owner}
                    repo={state.result.repo}
                    defaultBranch={state.result.defaultBranch}
                    readmePath={state.result.readmePath}
                  />
                </div>
              ) : state.result?.status === "not_found" ? (
                <div className="flex flex-col items-start gap-4 rounded-[20px] border border-border bg-surface p-6 sm:p-8">
                  <div className="inline-flex size-12 items-center justify-center rounded-full bg-surface-container text-foreground shadow-pill">
                    <FileX2 className="size-5 text-accent-warm-soft" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="type-card-title font-heading text-foreground">
                      {copy.notFoundTitle}
                    </h3>
                    <p className="max-w-[52ch] type-body text-muted-foreground">
                      {copy.notFoundDescription}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-start gap-4 rounded-[20px] border border-border bg-surface p-6 sm:p-8">
                  <div className="space-y-1.5">
                    <h3 className="type-card-title font-heading text-foreground">
                      {copy.errorTitle}
                    </h3>
                    <p className="max-w-[54ch] type-body text-muted-foreground">
                      {copy.errorDescription}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleRetry}
                  >
                    <RefreshCw className="size-4" />
                    <span>{copy.retry}</span>
                  </Button>
                </div>
              )}
            </DialogBody>

            <DialogFooter className="justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ variant: "default", size: "sm" }),
                    "group/gh",
                  )}
                >
                  <span>{copy.openGitHub}</span>
                  <ArrowUpRight className="size-4 transition-transform duration-[180ms] group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5" />
                </a>

                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                    })}
                  >
                    <span>{copy.openHomepage}</span>
                    <ExternalLink className="size-4" />
                  </a>
                )}
              </div>

              <DialogClose
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hidden sm:inline-flex"
                  />
                }
              >
                {copy.close}
              </DialogClose>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export { ProjectReadmeModal };
