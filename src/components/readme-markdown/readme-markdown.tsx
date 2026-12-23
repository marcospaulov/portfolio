"use client";

import { cn } from "cn";
import Markdown, { type Components } from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import remarkGfm from "remark-gfm";

export interface ReadmeMarkdownProps {
  content: string;
  owner: string;
  repo: string;
  defaultBranch?: string;
  readmePath?: string;
  className?: string;
}

const sanitizeSchema = {
  ...defaultSchema,
  tagNames: [
    ...(defaultSchema.tagNames ?? []),
    "details",
    "summary",
    "picture",
    "source",
    "kbd",
    "mark",
    "sub",
    "sup",
  ],
  attributes: {
    ...defaultSchema.attributes,
    "*": [...(defaultSchema.attributes?.["*"] ?? []), "align"],
    img: [
      ...(defaultSchema.attributes?.img ?? []),
      "src",
      "alt",
      "title",
      "width",
      "height",
      "align",
    ],
    source: ["srcSet", "media", "type"],
    details: ["open"],
    a: [...(defaultSchema.attributes?.a ?? []), "href", "title"],
    code: [...(defaultSchema.attributes?.code ?? []), "className"],
  },
};

function getReadmeDirectory(readmePath: string): string {
  const normalized = readmePath.replace(/\\/g, "/");
  const lastSlash = normalized.lastIndexOf("/");
  return lastSlash === -1 ? "" : normalized.slice(0, lastSlash);
}

function resolveGitHubUrl(
  rawUrl: string | undefined,
  options: {
    owner: string;
    repo: string;
    defaultBranch: string;
    readmePath: string;
    isAsset: boolean;
  },
): string | undefined {
  if (!rawUrl) {
    return undefined;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return undefined;
  }

  const lower = trimmed.toLowerCase();
  if (lower.startsWith("javascript:") || lower.startsWith("vbscript:")) {
    return undefined;
  }

  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("data:image/")
  ) {
    return trimmed;
  }

  const baseDir = getReadmeDirectory(options.readmePath);
  const rootRelative = trimmed.startsWith("/")
    ? trimmed.slice(1)
    : baseDir
      ? `${baseDir}/${trimmed}`
      : trimmed;

  const segments: string[] = [];
  for (const part of rootRelative.split("/")) {
    if (!part || part === ".") {
      continue;
    }
    if (part === "..") {
      segments.pop();
      continue;
    }
    segments.push(part);
  }

  const resolvedPath = segments.join("/");
  if (options.isAsset) {
    return `https://raw.githubusercontent.com/${options.owner}/${options.repo}/${options.defaultBranch}/${resolvedPath}`;
  }

  return `https://github.com/${options.owner}/${options.repo}/blob/${options.defaultBranch}/${resolvedPath}`;
}

function isBadgeImage(src: string, width?: string | number): boolean {
  const lower = src.toLowerCase();
  if (
    lower.includes("shields.io") ||
    lower.includes("badge.fury.io") ||
    lower.includes("badgen.net") ||
    lower.includes("komarev.com") ||
    lower.includes("/badge")
  ) {
    return true;
  }

  if (typeof width === "number" && width <= 160) {
    return true;
  }

  if (typeof width === "string") {
    const numeric = Number.parseInt(width, 10);
    if (!Number.isNaN(numeric) && numeric <= 160) {
      return true;
    }
  }

  return false;
}

function ReadmeMarkdown({
  content,
  owner,
  repo,
  defaultBranch = "main",
  readmePath = "README.md",
  className,
}: ReadmeMarkdownProps) {
  const components: Components = {
    h1: ({ className: elClass, ...props }) => (
      <h1
        className={cn(
          "mt-2 mb-5 border-b border-border pb-3 font-heading text-2xl leading-tight font-medium tracking-[-0.02em] text-foreground first:mt-0 sm:text-3xl",
          elClass,
        )}
        {...props}
      />
    ),
    h2: ({ className: elClass, ...props }) => (
      <h2
        className={cn(
          "mt-8 mb-4 border-b border-border pb-2 font-heading text-xl leading-snug font-medium tracking-[-0.02em] text-foreground sm:text-2xl",
          elClass,
        )}
        {...props}
      />
    ),
    h3: ({ className: elClass, ...props }) => (
      <h3
        className={cn(
          "mt-6 mb-3 font-heading text-lg leading-snug font-medium tracking-[-0.015em] text-foreground",
          elClass,
        )}
        {...props}
      />
    ),
    h4: ({ className: elClass, ...props }) => (
      <h4
        className={cn(
          "mt-5 mb-2 font-heading text-base font-semibold text-foreground",
          elClass,
        )}
        {...props}
      />
    ),
    p: ({ className: elClass, ...props }) => (
      <p
        className={cn(
          "my-3.5 type-body leading-relaxed text-foreground/85",
          elClass,
        )}
        {...props}
      />
    ),
    ul: ({ className: elClass, ...props }) => (
      <ul
        className={cn(
          "my-4 list-disc space-y-1.5 pl-6 type-body text-foreground/85 marker:text-accent-warm",
          elClass,
        )}
        {...props}
      />
    ),
    ol: ({ className: elClass, ...props }) => (
      <ol
        className={cn(
          "my-4 list-decimal space-y-1.5 pl-6 type-body text-foreground/85 marker:font-medium marker:text-foreground",
          elClass,
        )}
        {...props}
      />
    ),
    li: ({ className: elClass, ...props }) => (
      <li className={cn("leading-relaxed", elClass)} {...props} />
    ),
    blockquote: ({ className: elClass, ...props }) => (
      <blockquote
        className={cn(
          "my-5 rounded-r-[20px] border-l-2 border-accent-warm bg-surface px-5 py-3.5 text-muted-foreground",
          elClass,
        )}
        {...props}
      />
    ),
    hr: ({ className: elClass, ...props }) => (
      <hr className={cn("my-7 border-border", elClass)} {...props} />
    ),
    a: ({ href, className: elClass, children, ...props }) => {
      const resolvedHref = resolveGitHubUrl(href, {
        owner,
        repo,
        defaultBranch,
        readmePath,
        isAsset: false,
      });
      const isHash = resolvedHref?.startsWith("#");

      return (
        <a
          href={resolvedHref}
          target={isHash ? undefined : "_blank"}
          rel={isHash ? undefined : "noreferrer"}
          className={cn(
            "font-medium text-accent-clay underline decoration-accent-warm/50 underline-offset-4 transition-colors duration-[180ms] hover:text-foreground hover:decoration-foreground",
            elClass,
          )}
          {...props}
        >
          {children}
        </a>
      );
    },
    pre: ({ className: elClass, ...props }) => (
      <pre
        className={cn(
          "my-5 overflow-x-auto rounded-[20px] border border-transparent bg-surface-ink p-5 text-sm leading-relaxed text-[#f3f0ee] dark:border-border [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit",
          elClass,
        )}
        {...props}
      />
    ),
    code: ({ className: elClass, ...props }) => (
      <code
        className={cn(
          "rounded-md bg-muted/80 px-1.5 py-0.5 text-[0.9em] font-medium text-foreground",
          elClass,
        )}
        {...props}
      />
    ),
    table: ({ className: elClass, ...props }) => (
      <div className="my-5 overflow-x-auto rounded-[20px] border border-border bg-surface">
        <table
          className={cn("w-full border-collapse text-left text-sm", elClass)}
          {...props}
        />
      </div>
    ),
    thead: ({ className: elClass, ...props }) => (
      <thead
        className={cn("border-b border-border bg-background/70", elClass)}
        {...props}
      />
    ),
    th: ({ className: elClass, ...props }) => (
      <th
        className={cn(
          "px-4 py-3 text-xs font-bold tracking-[0.04em] text-foreground uppercase",
          elClass,
        )}
        {...props}
      />
    ),
    td: ({ className: elClass, ...props }) => (
      <td
        className={cn(
          "border-t border-border-subtle px-4 py-3 text-foreground/85",
          elClass,
        )}
        {...props}
      />
    ),
    img: ({ src, alt, width, className: elClass, ...props }) => {
      const resolvedSrc =
        typeof src === "string"
          ? resolveGitHubUrl(src, {
              owner,
              repo,
              defaultBranch,
              readmePath,
              isAsset: true,
            })
          : undefined;

      if (!resolvedSrc) {
        return null;
      }

      const badge = isBadgeImage(resolvedSrc, width);

      return (
        // biome-ignore lint/performance/noImgElement: README images originate from arbitrary external GitHub and badge hosts
        <img
          src={resolvedSrc}
          alt={alt ?? ""}
          width={width}
          loading="lazy"
          className={cn(
            badge
              ? "my-1 mr-1.5 inline-block h-auto max-w-full align-middle"
              : "my-5 block h-auto max-h-[460px] max-w-full rounded-[20px] border border-border bg-surface object-contain",
            elClass,
          )}
          {...props}
        />
      );
    },
    details: ({ className: elClass, ...props }) => (
      <details
        className={cn(
          "my-4 rounded-[20px] border border-border bg-surface px-5 py-3.5",
          elClass,
        )}
        {...props}
      />
    ),
    summary: ({ className: elClass, ...props }) => (
      <summary
        className={cn(
          "cursor-pointer font-medium text-foreground select-none",
          elClass,
        )}
        {...props}
      />
    ),
  };

  return (
    <div
      data-slot="readme-markdown"
      className={cn("min-w-0 break-words", className)}
    >
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, [rehypeSanitize, sanitizeSchema]]}
        components={components}
      >
        {content}
      </Markdown>
    </div>
  );
}

export { ReadmeMarkdown };
