"use client";

import { Brand, BrandName } from "@components/brand";
import { LanguageToggle } from "@components/language-toggle";
import {
  Navbar,
  NavbarActions,
  NavbarContainer,
  NavbarLink,
  NavbarNav,
  NavbarProgress,
} from "@components/navbar";
import { ThemeToggle } from "@components/theme-toggle";
import { Button, buttonVariants } from "@ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@ui/sheet";
import { cn } from "cn";
import { ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import { useLocale } from "./locale-provider";
import { useTheme } from "./theme-provider";

const sectionIds = ["projetos", "experiencia", "sobre", "stack", "contato"];

function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectsPage = pathname.startsWith("/projects");
  const { locale, setLocale, content } = useLocale();
  const { resolvedTheme, mounted, toggleTheme } = useTheme();
  const themeLabel = !mounted
    ? content.nav.toggleTheme
    : resolvedTheme === "dark"
      ? content.nav.switchToLight
      : content.nav.switchToDark;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [activeSection, setActiveSection] = React.useState<string>("");

  React.useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 24);
      if (isHome && scrollTop < 240) {
        setActiveSection("");
      }

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  React.useEffect(() => {
    if (!isHome) {
      setActiveSection(isProjectsPage ? "projetos" : "");
      return;
    }

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, [isHome, isProjectsPage]);

  const navItems = [
    {
      id: "projetos",
      href: isHome ? "#projetos" : "/projects",
      label: content.nav.projects,
    },
    {
      id: "experiencia",
      href: isHome ? "#experiencia" : "/#experiencia",
      label: content.nav.experience,
    },
    {
      id: "sobre",
      href: isHome ? "#sobre" : "/#sobre",
      label: content.nav.about,
    },
    {
      id: "stack",
      href: isHome ? "#stack" : "/#stack",
      label: content.nav.stack,
    },
    {
      id: "contato",
      href: isHome ? "#contato" : "/#contato",
      label: content.nav.contact,
    },
  ];

  const brandHref = isHome ? "#inicio" : "/";

  return (
    <Navbar scrolled={scrolled}>
      <NavbarContainer>
        <Brand
          href={isHome ? brandHref : undefined}
          render={isHome ? undefined : <Link href={brandHref} />}
        >
          <BrandName>
            {content.brand.name}
            <span aria-hidden="true" className="text-accent-warm">
              .
            </span>
          </BrandName>
        </Brand>

        <NavbarNav aria-label={content.nav.menuTitle}>
          {navItems.map((item) => {
            const isActive =
              (isProjectsPage && item.id === "projetos") ||
              (isHome && activeSection === item.id);

            return (
              <NavbarLink
                key={item.id}
                active={isActive}
                href={item.href.startsWith("#") ? item.href : undefined}
                render={
                  item.href.startsWith("#") ? undefined : (
                    <Link href={item.href} />
                  )
                }
              >
                {item.label}
              </NavbarLink>
            );
          })}
        </NavbarNav>

        <NavbarActions>
          <ThemeToggle label={themeLabel} onClick={toggleTheme} />

          <LanguageToggle value={locale} onValueChange={setLocale} />

          <a
            href={content.nav.resumeHref}
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "hidden lg:inline-flex",
            )}
          >
            {content.nav.downloadResume}
            <ArrowUpRight />
          </a>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="secondary"
                  size="icon-sm"
                  className="md:hidden"
                  aria-label={content.nav.openMenu}
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader className="border-b border-border">
                <SheetTitle>{content.nav.menuTitle}</SheetTitle>
                <SheetDescription>
                  {content.nav.menuDescription}
                </SheetDescription>
              </SheetHeader>
              <nav
                aria-label={content.nav.menuTitle}
                className="flex flex-col gap-1.5 px-4 pt-2"
              >
                {navItems.map((item) => {
                  const isActive =
                    (isProjectsPage && item.id === "projetos") ||
                    (isHome && activeSection === item.id);
                  const linkClassName = cn(
                    "flex items-center justify-between rounded-[20px] px-4 py-3 text-lg font-medium tracking-[-0.02em] text-foreground/80 transition-[background-color,color] duration-[180ms] hover:bg-surface-container hover:text-foreground",
                    isActive &&
                      "bg-surface-container text-foreground shadow-pill",
                  );

                  return (
                    <SheetClose
                      key={item.id}
                      nativeButton={false}
                      render={(props) =>
                        item.href.startsWith("#") ? (
                          <a
                            {...props}
                            href={item.href}
                            className={linkClassName}
                          >
                            {props.children}
                          </a>
                        ) : (
                          <Link
                            {...props}
                            href={item.href}
                            className={linkClassName}
                          >
                            {props.children}
                          </Link>
                        )
                      }
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="size-2 rounded-full bg-accent-warm"
                        />
                      )}
                    </SheetClose>
                  );
                })}
              </nav>
              <div className="mt-auto border-t border-border p-6">
                <SheetClose
                  nativeButton={false}
                  render={(props) => (
                    <a
                      {...props}
                      href={content.nav.resumeHref}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(
                        buttonVariants({ variant: "default", size: "lg" }),
                        "w-full",
                      )}
                    >
                      {props.children}
                    </a>
                  )}
                >
                  {content.nav.downloadResume}
                  <ArrowUpRight />
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </NavbarActions>
      </NavbarContainer>
      {scrolled && <NavbarProgress progress={progress} />}
    </Navbar>
  );
}

export { SiteHeader };
