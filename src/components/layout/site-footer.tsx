"use client";

import { Brand, BrandName } from "@components/brand";
import { LanguageToggle } from "@components/language-toggle";
import { ThemeToggle } from "@components/theme-toggle";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "./locale-provider";
import { useTheme } from "./theme-provider";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/marcospaulov0/" },
  { label: "GitHub", href: "https://github.com/marcospaulov" },
  { label: "X", href: "https://x.com/marcospaulov01" },
];

function SiteFooter() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { locale, setLocale, content } = useLocale();
  const { resolvedTheme, mounted, toggleTheme } = useTheme();
  const themeLabel = !mounted
    ? content.nav.toggleTheme
    : resolvedTheme === "dark"
      ? content.nav.switchToLight
      : content.nav.switchToDark;

  const navItems = [
    { href: isHome ? "#projetos" : "/projects", label: content.nav.projects },
    {
      href: isHome ? "#experiencia" : "/#experiencia",
      label: content.nav.experience,
    },
    { href: isHome ? "#sobre" : "/#sobre", label: content.nav.about },
    { href: isHome ? "#stack" : "/#stack", label: content.nav.stack },
    { href: isHome ? "#contato" : "/#contato", label: content.nav.contact },
  ];

  const topHref = isHome ? "#inicio" : "#top";

  return (
    <footer className="relative z-10 mt-12 border-t border-transparent bg-surface-ink text-white dark:border-border">
      <div className="mx-auto max-w-[1280px] px-6 pt-20 pb-24 sm:px-10 md:pt-24 md:pb-32 lg:px-14">
        {/* Conversational Headline & Top Row */}
        <div className="flex flex-col justify-between gap-8 pb-16 md:flex-row md:items-end">
          <div className="space-y-5">
            <Brand
              href={isHome ? "#inicio" : undefined}
              render={isHome ? undefined : <Link href="/" />}
              className="text-white"
            >
              <BrandName className="text-xl text-white">
                {content.brand.name}
                <span aria-hidden="true" className="text-accent-warm">
                  .
                </span>
              </BrandName>
            </Brand>
            <h2 className="max-w-[20ch] font-heading text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-medium tracking-[-0.02em] text-white">
              {content.footer.headline}
            </h2>
          </div>

          <a
            href={topHref}
            aria-label={content.brand.name}
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-[background-color,color,border-color,transform] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-surface-ink"
          >
            <ArrowUp className="size-5" />
          </a>
        </div>

        {/* 4-Column Editorial Link Grid */}
        <div className="grid grid-cols-1 gap-10 pb-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Column 1: Navigation */}
          <div className="space-y-4">
            <h3 className="text-xs leading-none font-bold tracking-[0.04em] text-white/55 uppercase">
              {content.footer.navigationTitle}
            </h3>
            <ul className="space-y-3 text-sm font-[450]">
              {navItems.map((item) => (
                <li key={item.href}>
                  {item.href.startsWith("#") ? (
                    <a
                      href={item.href}
                      className="text-white/85 transition-colors duration-[180ms] hover:text-accent-warm"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-white/85 transition-colors duration-[180ms] hover:text-accent-warm"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Selected Projects */}
          <div className="space-y-4">
            <h3 className="text-xs leading-none font-bold tracking-[0.04em] text-white/55 uppercase">
              {content.footer.projectsTitle}
            </h3>
            <ul className="space-y-3 text-sm font-[450]">
              <li>
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-1.5 text-white transition-colors duration-[180ms] hover:text-accent-warm"
                >
                  <span>{content.projects.viewAllLabel}</span>
                  <ArrowUpRight className="size-3.5 text-accent-warm transition-transform duration-[180ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </li>
              {content.projects.items.map((project) => (
                <li key={project.id}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-white/85 transition-colors duration-[180ms] hover:text-accent-warm"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className="size-3.5 text-white/55 transition-transform duration-[180ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-warm" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Contact (with small prefix icons per design.md) */}
          <div className="space-y-4">
            <h3 className="text-xs leading-none font-bold tracking-[0.04em] text-white/55 uppercase">
              {content.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm font-[450]">
              <li>
                <a
                  href={content.contact.whatsappInfo.directHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/85 transition-colors duration-[180ms] hover:text-accent-warm"
                >
                  <Phone className="size-4 shrink-0 text-accent-warm" />
                  <span>{content.contact.whatsappInfo.directValue}</span>
                </a>
              </li>
              <li>
                <a
                  href={content.contact.emailInfo.emailHref}
                  className="inline-flex items-center gap-2.5 text-white/85 transition-colors duration-[180ms] hover:text-accent-warm"
                >
                  <Mail className="size-4 shrink-0 text-accent-warm" />
                  <span>{content.contact.emailInfo.emailValue}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-white/70">
                <MapPin className="size-4 shrink-0 text-white/55" />
                <span>{content.contact.emailInfo.locationValue}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Social & Resume */}
          <div className="space-y-4">
            <h3 className="text-xs leading-none font-bold tracking-[0.04em] text-white/55 uppercase">
              {content.footer.linksTitle}
            </h3>
            <ul className="space-y-3 text-sm font-[450]">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-white/85 transition-colors duration-[180ms] hover:text-accent-warm"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="size-3.5 text-white/55 transition-transform duration-[180ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-warm" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={content.nav.resumeHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-white/85 transition-colors duration-[180ms] hover:text-accent-warm"
                >
                  <span>{content.footer.resumeLabel}</span>
                  <ArrowUpRight className="size-3.5 text-white/55 transition-transform duration-[180ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-warm" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Divider & Row */}
        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/20 pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1 text-sm font-[450] text-white/65 sm:flex-row sm:items-center sm:gap-4">
            <p>{content.footer.copyright}</p>
            <span aria-hidden="true" className="hidden text-white/30 sm:inline">
              ·
            </span>
            <p>{content.brand.role}</p>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle tone="dark" label={themeLabel} onClick={toggleTheme} />
            <LanguageToggle
              tone="dark"
              value={locale}
              onValueChange={setLocale}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

export { SiteFooter };
