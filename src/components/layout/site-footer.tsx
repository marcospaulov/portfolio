"use client";

import { Brand, BrandName, BrandTagline, BrandText } from "@components/brand";
import { useLocale } from "./locale-provider";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/marcospaulov0/" },
  { label: "GitHub", href: "https://github.com/marcospaulov" },
  { label: "X", href: "https://x.com/marcospaulov01" },
];

function SiteFooter() {
  const { content } = useLocale();

  return (
    <footer className="relative z-10 border-t border-border bg-background py-10 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:px-8 md:flex-row">
        <Brand href="#inicio" size="sm">
          <BrandText>
            <BrandName>
              {content.brand.name}
              <span aria-hidden="true" className="text-accent-warm">
                .
              </span>
            </BrandName>
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
            <BrandTagline>{content.brand.role}</BrandTagline>
          </BrandText>
        </Brand>

        <p>{content.footer.copyright}</p>

        <div className="flex items-center gap-6 font-medium">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors duration-[180ms] hover:text-accent-warm-soft"
            >
              {social.label}
            </a>
          ))}
          <a
            href={content.nav.resumeHref}
            target="_blank"
            rel="noreferrer"
            className="transition-colors duration-[180ms] hover:text-accent-warm-soft"
          >
            {content.footer.resumeLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}

export { SiteFooter };
