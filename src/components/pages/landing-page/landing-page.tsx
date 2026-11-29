"use client";

import { useLocale } from "@components/layout";
import { Reveal } from "@components/motion";
import { Section } from "@components/section";
import {
  SectionHeader,
  SectionHeaderDescription,
  SectionHeaderGroup,
  SectionHeaderTitle,
} from "@components/section-header";
import type { StackIconKey } from "@lib/content";
import { buttonVariants } from "@ui/button";
import { cn } from "cn";
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  Cloud,
  LayoutGrid,
  Server,
} from "lucide-react";
import Image from "next/image";
import { ContactSection, ProjectVisual } from "./components";

const stackIcons: Record<StackIconKey, React.ReactNode> = {
  backend: <Server className="size-5" />,
  frontend: <LayoutGrid className="size-5" />,
  ai: <Bot className="size-5" />,
  cloud: <Cloud className="size-5" />,
};

function LandingPage() {
  const { content } = useLocale();
  const { hero, projects, experience, about, stack } = content;

  return (
    <main className="relative z-10 flex flex-1 flex-col">
      {/* Studio Hero Section - Full-bleed to y = 0 behind borderless header */}
      <Section
        id="inicio"
        variant="hero"
        className="w-full overflow-hidden border-b border-border/70 bg-[#070709]"
      >
        <div
          aria-hidden="true"
          className="studio-grid pointer-events-none absolute inset-0"
        />

        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 text-center sm:px-8">
          <h1 className="type-display animate-hero-rise max-w-4xl font-heading font-bold text-foreground">
            {hero.headline}
          </h1>

          <p
            style={{ animationDelay: "90ms" }}
            className="type-body animate-hero-rise mt-5 max-w-[52ch] text-muted-foreground"
          >
            {hero.description}
          </p>

          <div
            style={{ animationDelay: "160ms" }}
            className="animate-hero-rise mt-7"
          >
            <a
              href="#projetos"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "group/cta font-semibold",
              )}
            >
              {hero.primaryCta}
              <ArrowDown className="transition-transform duration-[200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-y-0.5" />
            </a>
          </div>

          {/* Seamless Studio Portrait Stage */}
          <div
            style={{ animationDelay: "220ms" }}
            className="animate-portrait-settle relative mt-8 w-full max-w-4xl sm:mt-10"
          >
            <div
              aria-hidden="true"
              className="portrait-rim pointer-events-none absolute inset-x-0 -top-8 bottom-0 mx-auto max-w-xl"
            />

            <div className="relative mx-auto h-[320px] w-[260px] overflow-hidden sm:h-[380px] sm:w-[320px] md:h-[400px] md:w-[340px]">
              <Image
                src="/Classic Black-Tie Studio Portrait.png"
                alt={hero.portraitAlt}
                fill
                priority
                sizes="(max-width: 640px) 260px, 340px"
                className="object-cover object-top"
              />
              {/* Soft radial/edge dissolve into obsidian backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, #070709 0%, rgba(7,7,9,0.55) 16%, transparent 42%), linear-gradient(to right, #070709 0%, transparent 18%, transparent 82%, #070709 100%), linear-gradient(to bottom, #070709 0%, transparent 14%)",
                }}
              />
            </div>

            <div className="mt-2 flex flex-col items-center justify-between gap-2 border-t border-border/70 pt-4 text-sm text-muted-foreground sm:flex-row">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-accent-warm"
                />
                {hero.locationNote}
              </span>
              <span className="font-mono text-sm text-muted-foreground">
                {hero.focusNote}
              </span>
            </div>
          </div>
        </div>
      </Section>

      {/* Main Content Container */}
      <div className="mx-auto w-full max-w-6xl space-y-24 px-5 py-20 sm:px-8 md:space-y-32 md:py-28">
        {/* Selected Projects */}
        <Section id="projetos">
          <Reveal>
            <SectionHeader align="split">
              <SectionHeaderGroup>
                <SectionHeaderTitle>{projects.title}</SectionHeaderTitle>
              </SectionHeaderGroup>
              <SectionHeaderDescription>
                {projects.description}
              </SectionHeaderDescription>
            </SectionHeader>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {projects.items.map((project, index) => (
              <Reveal key={project.id} delay={index * 90}>
                <article className="group/project card-glow flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
                  <ProjectVisual variant={project.visual} />

                  <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-accent-warm-soft">
                        {project.category}
                      </p>
                      <h3 className="font-heading type-body font-semibold text-foreground">
                        {project.title}
                      </h3>
                      <p className="type-body text-muted-foreground">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-4 border-t border-border-subtle pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="font-mono text-sm text-muted-foreground">
                        {project.stack.join(" · ")}
                      </p>

                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-[180ms] hover:text-accent-warm-soft"
                      >
                        {projects.repoLabel}
                        <ArrowUpRight className="size-4 transition-transform duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Experience and Education */}
        <Section id="experiencia" variant="spaced">
          <Reveal>
            <SectionHeader align="split">
              <SectionHeaderGroup>
                <SectionHeaderTitle>{experience.title}</SectionHeaderTitle>
              </SectionHeaderGroup>
              <SectionHeaderDescription>
                {experience.description}
              </SectionHeaderDescription>
            </SectionHeader>
          </Reveal>

          <div className="divide-y divide-border border-b border-border">
            {experience.roles.map((role, index) => (
              <Reveal key={role.id} delay={index * 80}>
                <article className="grid grid-cols-1 gap-6 py-9 first:pt-2 md:grid-cols-12 md:gap-8">
                  <div className="space-y-1.5 md:col-span-4">
                    <h3 className="font-heading type-body font-semibold text-foreground">
                      {role.company}
                    </h3>
                    <p className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground tabular-nums">
                      {role.current && (
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full bg-accent-warm"
                        />
                      )}
                      {role.period}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {role.location}
                    </p>
                  </div>

                  <div className="space-y-4 md:col-span-8">
                    <p className="font-heading type-body font-semibold text-foreground">
                      {role.role}
                    </p>
                    <p className="max-w-[65ch] type-body text-muted-foreground">
                      {role.summary}
                    </p>
                    <ul className="max-w-[65ch] space-y-2.5 type-body text-muted-foreground">
                      {role.highlights.map((item) => (
                        <li key={item.slice(0, 28)} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 size-1 shrink-0 rounded-full bg-accent-warm/80"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Education Strip */}
          <Reveal>
            <div className="space-y-6 pt-2">
              <h3 className="font-heading type-body font-semibold text-foreground">
                {experience.educationTitle}
              </h3>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
                {experience.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="space-y-1.5 border-l border-border pl-4"
                  >
                    <p className="font-mono text-sm text-muted-foreground tabular-nums">
                      {edu.period}
                    </p>
                    <p className="font-heading type-body font-semibold text-foreground">
                      {edu.institution}
                    </p>
                    <p className="type-body text-muted-foreground">
                      {edu.program}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Section>
      </div>

      {/* Full-bleed Tonal About Section */}
      <Section
        id="sobre"
        className="w-full border-y border-border/80 bg-surface/60 py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
              <div className="space-y-4 md:col-span-4">
                <h2 className="type-heading font-heading font-bold text-foreground">
                  {about.title}
                </h2>
                <div className="space-y-1 pt-1">
                  <p className="text-sm text-muted-foreground">
                    {about.noteLabel}
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    {about.noteValue}
                  </p>
                </div>
              </div>

              <div className="max-w-[65ch] space-y-5 type-body text-foreground/85 md:col-span-8">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Stack & Contact Container */}
      <div className="mx-auto w-full max-w-6xl space-y-24 px-5 py-20 sm:px-8 md:space-y-32 md:py-28">
        {/* Technical Focus / Stack */}
        <Section id="stack">
          <Reveal>
            <SectionHeader align="split">
              <SectionHeaderGroup>
                <SectionHeaderTitle>{stack.title}</SectionHeaderTitle>
              </SectionHeaderGroup>
              <SectionHeaderDescription>
                {stack.description}
              </SectionHeaderDescription>
            </SectionHeader>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
              {stack.items.map((item) => (
                <div
                  key={item.id}
                  className="group/stack flex flex-col justify-between gap-6 bg-card p-6 transition-colors duration-[200ms] hover:bg-[#141418] sm:p-8"
                >
                  <div className="space-y-3">
                    <div className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-surface-container text-muted-foreground transition-colors duration-[200ms] group-hover/stack:border-accent-warm/30 group-hover/stack:text-accent-warm-soft">
                      {stackIcons[item.icon]}
                    </div>
                    <h3 className="font-heading type-body font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="type-body text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <p className="border-t border-border-subtle pt-4 font-mono text-sm text-muted-foreground">
                    {item.tools.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Section>

        {/* Contact Section */}
        <ContactSection />
      </div>
    </main>
  );
}

export { LandingPage };
