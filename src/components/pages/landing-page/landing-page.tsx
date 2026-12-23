"use client";

import { useLocale } from "@components/layout";
import {
  HeroParallaxStage,
  OrbitalPath,
  ParallaxLayer,
  Reveal,
} from "@components/motion";
import { Section } from "@components/section";
import {
  SectionHeader,
  SectionHeaderDescription,
  SectionHeaderEyebrow,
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
  ChevronDown,
  Cloud,
  LayoutGrid,
  Server,
} from "lucide-react";
import Image from "next/image";
import * as React from "react";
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
  const [openArchitectureId, setOpenArchitectureId] = React.useState<
    string | null
  >(null);

  return (
    <main className="relative z-10 flex flex-1 flex-col">
      {/* Editorial Hero Section with 40px Stadium 3-Plane 2.5D Parallax Frame */}
      <Section id="inicio" variant="hero" className="w-full overflow-x-clip">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          {/* Asymmetric Editorial Masthead */}
          <div className="flex flex-col items-start justify-between gap-6 pb-8 md:flex-row md:items-end md:gap-10 md:pb-10">
            <h1 className="type-display animate-hero-rise font-heading text-foreground">
              {hero.headline}
            </h1>

            <div
              style={{ animationDelay: "90ms" }}
              className="animate-hero-rise shrink-0"
            >
              <a
                href="#projetos"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "group/cta",
                )}
              >
                <span>{hero.primaryCta}</span>
                <ArrowDown className="transition-transform duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* 40px Stadium Media Frame — 3-Plane 2.5D Parallax Stage */}
          <HeroParallaxStage
            style={{
              animationDelay: "160ms",
              background:
                "radial-gradient(ellipse 52% 82% at 50% 62%, #000000 0%, #090908 42%, #141413 84%)",
            }}
            className="animate-portrait-settle relative h-[430px] w-full overflow-hidden rounded-[40px] bg-surface-ink sm:h-[490px] md:h-[540px] lg:h-[580px]"
          >
            {/* Plane 1 (z-scene): Atmospheric glow, orbital trajectory & giant Z-sandwiched ghost title */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none will-change-transform motion-reduce:transform-none"
              style={{
                transform:
                  "translate3d(calc(var(--px) * -14px), calc(var(--py) * -10px + var(--sp) * 34px), 0)",
              }}
            >
              {/* Soft warm studio rim */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 56% 52% at 50% 44%, rgba(243, 115, 56, 0.16) 0%, rgba(243, 115, 56, 0.04) 44%, transparent 74%)",
                }}
              />

              {/* Sweeping Light Signal Orange orbital trajectory */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1280 580"
                fill="none"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full opacity-75"
              >
                <path
                  d="M -60 440 C 260 110, 740 70, 1340 315"
                  stroke="#f37338"
                  strokeWidth="1.35"
                  strokeOpacity="0.65"
                />
                <circle
                  cx="960"
                  cy="192"
                  r="4"
                  fill="#f37338"
                  fillOpacity="0.85"
                />
              </svg>

              {/* Monumental Z-sandwiched ghost typography behind portrait */}
              <div className="absolute inset-x-0 top-[14%] flex justify-center overflow-hidden px-4 sm:top-[12%]">
                <span className="font-heading text-[clamp(4.25rem,13vw,11.5rem)] leading-[0.88] font-medium tracking-[-0.03em] whitespace-nowrap text-[#f3f0ee]/[0.08]">
                  FULL STACK
                </span>
              </div>
            </div>

            {/* Plane 2 (z-mid): Studio Portrait subject seamlessly anchored in stadium */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center will-change-transform motion-reduce:transform-none"
              style={{
                transform:
                  "translate3d(calc(var(--px) * 10px), calc(var(--py) * 8px + var(--sp) * -18px), 0)",
              }}
            >
              <div
                className="relative h-[375px] w-[300px] sm:h-[445px] sm:w-[360px] md:h-[495px] md:w-[400px] lg:h-[535px] lg:w-[435px]"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 64% 78% at 50% 62%, #000 54%, transparent 94%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 64% 78% at 50% 62%, #000 54%, transparent 94%)",
                }}
              >
                <Image
                  src="/Classic Black-Tie Studio Portrait.png"
                  alt={hero.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 400px, 435px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Plane 3 (z-near): Foreground editorial anchors & docked satellite CTA */}
            <div
              className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-6 sm:p-9 lg:p-11 will-change-transform motion-reduce:transform-none"
              style={{
                transform:
                  "translate3d(calc(var(--px) * 18px), calc(var(--py) * 12px + var(--sp) * -32px), 0)",
              }}
            >
              <div className="flex items-center justify-between gap-4">
                <p className="type-eyebrow inline-flex items-center gap-2 text-[#f3f0ee]/90">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-accent-warm"
                  />
                  <span>{content.brand.role}</span>
                </p>
              </div>

              <div className="flex items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-[#f3f0ee]">
                    {hero.locationNote}
                  </p>
                  <p className="text-sm font-[450] text-[#f3f0ee]/70">
                    {hero.focusNote}
                  </p>
                </div>
              </div>
            </div>
          </HeroParallaxStage>
        </div>
      </Section>

      {/* Main Content Flow */}
      <div className="mx-auto w-full max-w-[1280px] space-y-24 px-5 py-16 sm:px-8 md:space-y-32 md:py-24 lg:px-12">
        {/* Selected Projects — Asymmetric Circular Constellation with Orbital Arcs */}
        <Section id="projetos" className="relative">
          <Reveal>
            <SectionHeader align="split">
              <SectionHeaderGroup>
                <SectionHeaderEyebrow>{projects.eyebrow}</SectionHeaderEyebrow>
                <SectionHeaderTitle>{projects.title}</SectionHeaderTitle>
              </SectionHeaderGroup>
              <SectionHeaderDescription>
                {projects.description}
              </SectionHeaderDescription>
            </SectionHeader>
          </Reveal>

          {/* Staggered Constellation Grid */}
          <div className="relative pt-4 md:pt-8">
            {/* Ghost Watermark positioned cleanly in the open upper-right editorial pocket */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 -z-10 hidden overflow-x-clip py-2 select-none lg:block"
            >
              <ParallaxLayer xRange={-28} yRange={0}>
                <p className="type-ghost leading-none whitespace-nowrap text-ghost">
                  {projects.eyebrow}
                </p>
              </ParallaxLayer>
            </div>

            {/* Desktop Light Signal Orange orbital trajectory connecting both portraits */}
            <OrbitalPath className="pointer-events-none absolute inset-x-0 top-10 -z-10 hidden h-[460px] w-full lg:block" />

            <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
              {projects.items.map((project, index) => {
                const isArchitectureOpen = openArchitectureId === project.id;
                const isSecond = index % 2 === 1;

                return (
                  <article
                    key={project.id}
                    className={cn(
                      "flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left",
                      isSecond ? "lg:mt-36 lg:pl-10" : "lg:pr-10",
                    )}
                  >
                    <Reveal
                      delay={index * 110}
                      className="w-full max-w-[460px]"
                    >
                      {/* Circular Portrait + Protruding White Satellite CTA */}
                      <ParallaxLayer
                        yRange={isSecond ? -24 : 20}
                        className="relative mx-auto mb-10 size-[240px] sm:size-[300px] lg:mx-0 lg:size-[324px]"
                      >
                        <div className="group/orbit relative size-full">
                          <div className="relative size-full overflow-hidden rounded-full bg-surface shadow-halo">
                            <Image
                              src={project.imageSrc}
                              alt={project.imageAlt}
                              fill
                              sizes="(max-width: 640px) 240px, (max-width: 1024px) 300px, 324px"
                              className="object-cover transition-transform duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/orbit:scale-[1.04]"
                            />
                          </div>

                          {/* Docked White Satellite Circular Micro-CTA (protruding ~40% bottom-right) */}
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} — ${projects.repoLabel}`}
                            className={cn(
                              buttonVariants({
                                variant: "satellite",
                                size: "icon-lg",
                              }),
                              "group/sat absolute right-1 bottom-2 z-20 size-14 shadow-halo transition-[background-color,color,transform] duration-[200ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 sm:right-2 sm:bottom-3",
                            )}
                          >
                            <ArrowUpRight className="size-5 transition-transform duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/sat:translate-x-0.5 group-hover/sat:-translate-y-0.5" />
                          </a>
                        </div>
                      </ParallaxLayer>

                      {/* Editorial Metadata & Copy below Circle */}
                      <div className="space-y-4">
                        <p className="type-eyebrow inline-flex items-center gap-2 text-foreground">
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-full bg-accent-warm"
                          />
                          <span>{project.category}</span>
                        </p>

                        <h3 className="type-card-title font-heading text-foreground">
                          {project.title}
                        </h3>

                        <p className="type-body mx-auto max-w-[44ch] text-muted-foreground lg:mx-0">
                          {project.description}
                        </p>

                        <p className="border-t border-border pt-4 text-sm font-medium text-foreground/80">
                          {project.stack.join(" · ")}
                        </p>

                        {/* Clean interactive actions: GitHub + on-demand architecture schematic */}
                        <div className="flex flex-wrap items-center justify-center gap-5 pt-1 lg:justify-start">
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                            className={cn(
                              buttonVariants({
                                variant: "default",
                                size: "sm",
                              }),
                              "group/repo",
                            )}
                          >
                            <span>{projects.repoLabel}</span>
                            <ArrowUpRight className="size-4 transition-transform duration-[180ms] group-hover/repo:translate-x-0.5 group-hover/repo:-translate-y-0.5" />
                          </a>

                          <button
                            type="button"
                            aria-expanded={isArchitectureOpen}
                            onClick={() =>
                              setOpenArchitectureId(
                                isArchitectureOpen ? null : project.id,
                              )
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-accent-clay transition-colors duration-[180ms] hover:text-foreground"
                          >
                            <span>
                              {isArchitectureOpen
                                ? projects.architectureHide
                                : projects.architectureShow}
                            </span>
                            <ChevronDown
                              className={cn(
                                "size-4 transition-transform duration-[200ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                                isArchitectureOpen && "rotate-180",
                              )}
                            />
                          </button>
                        </div>

                        {isArchitectureOpen && (
                          <div className="animate-tab-in pt-3">
                            <ProjectVisual variant={project.visual} />
                          </div>
                        )}
                      </div>
                    </Reveal>
                  </article>
                );
              })}
            </div>
          </div>
        </Section>

        {/* Experience & Education — Raised Lifted Cream 40px Stadium Sheet */}
        <Section id="experiencia" variant="surface" className="shadow-pill">
          <Reveal>
            <SectionHeader align="split">
              <SectionHeaderGroup>
                <SectionHeaderEyebrow>
                  {experience.eyebrow}
                </SectionHeaderEyebrow>
                <SectionHeaderTitle>{experience.title}</SectionHeaderTitle>
              </SectionHeaderGroup>
              <SectionHeaderDescription>
                {experience.description}
              </SectionHeaderDescription>
            </SectionHeader>
          </Reveal>

          <div className="mt-10 divide-y divide-border border-t border-b border-border">
            {experience.roles.map((role, index) => (
              <Reveal key={role.id} delay={index * 80}>
                <article className="grid grid-cols-1 gap-6 py-9 md:grid-cols-12 md:gap-10">
                  <div className="space-y-2 md:col-span-4">
                    <h3 className="type-card-title font-heading text-foreground">
                      {role.company}
                    </h3>
                    <p className="inline-flex items-center gap-2 text-sm font-medium text-foreground/80 tabular-nums">
                      {role.current && (
                        <span
                          aria-hidden="true"
                          className="size-2 rounded-full bg-accent-warm"
                        />
                      )}
                      {role.period}
                    </p>
                    <p className="type-label text-muted-foreground">
                      {role.location}
                    </p>
                  </div>

                  <div className="space-y-4 md:col-span-8">
                    <p className="type-body font-semibold text-foreground">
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
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-warm"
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

          {/* Education & Languages Strip */}
          <Reveal>
            <div className="mt-10 space-y-6">
              <p className="type-eyebrow inline-flex items-center gap-2 text-foreground">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-accent-warm-soft"
                />
                <span>{experience.educationTitle}</span>
              </p>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
                {experience.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="space-y-1.5 border-l border-border pl-5"
                  >
                    <p className="type-label text-muted-foreground tabular-nums">
                      {edu.period}
                    </p>
                    <p className="type-body font-semibold text-foreground">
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

        {/* About — Airy Editorial Canvas Cream Spread with Ghost Watermark */}
        <Section
          id="sobre"
          className="relative space-y-6 py-4 md:space-y-8 md:py-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none -mx-2 overflow-x-clip py-2 select-none"
          >
            <ParallaxLayer xRange={36} yRange={0}>
              <p className="type-ghost leading-none whitespace-nowrap text-ghost">
                MINAS GERAIS
              </p>
            </ParallaxLayer>
          </div>

          <Reveal>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
              <div className="space-y-4 md:col-span-4">
                <SectionHeaderEyebrow>{about.eyebrow}</SectionHeaderEyebrow>
                <h2 className="type-heading font-heading text-foreground">
                  {about.title}
                </h2>
                <div className="space-y-1 pt-2">
                  <p className="type-label text-muted-foreground">
                    {about.noteLabel}
                  </p>
                  <p className="type-body font-medium text-foreground">
                    {about.noteValue}
                  </p>
                </div>
              </div>

              <div className="max-w-[62ch] space-y-5 type-body text-foreground/85 md:col-span-8">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                ))}
              </div>
            </div>
          </Reveal>
        </Section>

        {/* Technical Stack — 40px Editorial Stadium Capabilities */}
        <Section id="stack">
          <Reveal>
            <SectionHeader align="split">
              <SectionHeaderGroup>
                <SectionHeaderEyebrow>{stack.eyebrow}</SectionHeaderEyebrow>
                <SectionHeaderTitle>{stack.title}</SectionHeaderTitle>
              </SectionHeaderGroup>
              <SectionHeaderDescription>
                {stack.description}
              </SectionHeaderDescription>
            </SectionHeader>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {stack.items.map((item, index) => (
              <Reveal
                key={item.id}
                delay={index * 75}
                className={cn(index % 2 === 1 && "md:mt-8")}
              >
                <article className="group/stack flex h-full flex-col justify-between gap-7 rounded-[40px] bg-surface p-8 shadow-pill transition-[transform,box-shadow] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-halo sm:p-10">
                  <div className="space-y-5">
                    <div className="inline-flex size-14 items-center justify-center rounded-full bg-surface-container text-foreground shadow-pill transition-colors duration-[200ms] group-hover/stack:bg-primary group-hover/stack:text-primary-foreground">
                      {stackIcons[item.icon]}
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="type-card-title font-heading text-foreground">
                        {item.title}
                      </h3>
                      <p className="type-body text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <p className="border-t border-border pt-5 text-sm font-medium text-foreground/80">
                    {item.tools.join(" · ")}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Contact Section */}
        <ContactSection />
      </div>
    </main>
  );
}

export { LandingPage };
