"use client";

import { LanguagesIcon, MenuIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, type MouseEvent } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter,
  SheetHeader, SheetTitle, SheetTrigger,
} from "@/components/ui/sheet";
import { getPathname } from "@/i18n/navigation";
import { brandAssets } from "@/lib/assets";

const sections = ["about", "experience", "work", "skills", "education", "contact"] as const;
const currentLink = "aria-[current=location]:text-brand aria-[current=location]:underline aria-[current=location]:underline-offset-8";
type Section = (typeof sections)[number];

function navigateToSection(target: HTMLElement) {
  const hash = `#${target.id}`;
  if (window.location.hash !== hash) window.history.pushState(null, "", hash);
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: "start" });
}

export function SiteHeader({ name }: { name: string }) {
  const locale = useLocale();
  const t = useTranslations("Navigation");
  const direction = locale === "ar" ? "rtl" : "ltr";
  const oppositeLocale = locale === "ar" ? "en" : "ar";
  const navigationTarget = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [currentSection, setCurrentSection] = useState<Section>();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const header = headerRef.current;
    const footer = document.querySelector("footer");
    let frame = 0;
    let initialScrollFrame = 0;
    let cancelled = false;

    function updateCurrentSection() {
      frame = 0;
      const { scrollHeight, clientHeight } = root;
      if (window.scrollY + clientHeight >= scrollHeight - 2) {
        setCurrentSection("contact");
        return;
      }

      const readingLine = (header?.getBoundingClientRect().bottom ?? 0) + 2;
      const visibleSection = sections.findLast((section) => {
        const element = document.getElementById(section);
        return element && element.getBoundingClientRect().top <= readingLine;
      });
      setCurrentSection(visibleSection);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateCurrentSection);
    }

    function updateInsets() {
      if (header) root.style.setProperty("--site-header-height", `${Math.ceil(header.getBoundingClientRect().height)}px`);
      if (footer) root.style.setProperty("--site-footer-height", `${Math.floor(footer.getBoundingClientRect().height)}px`);
      scheduleUpdate();
    }

    const observer = new ResizeObserver(updateInsets);
    if (header) observer.observe(header);
    if (footer) observer.observe(footer);
    updateInsets();

    const initialSection = sections.find((section) => window.location.hash === `#${section}`);
    const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    function alignInitialSection() {
      void document.fonts.ready.then(() => {
        if (cancelled) return;

        initialScrollFrame = window.requestAnimationFrame(() => {
          if (!initialSection || window.location.hash !== `#${initialSection}`) return;

          updateInsets();
          document.getElementById(initialSection)?.scrollIntoView({ block: "start", behavior: "instant" });
        });
      });
    }

    if (initialSection && navigation?.type === "navigate") {
      if (document.readyState === "complete") alignInitialSection();
      else window.addEventListener("load", alignInitialSection, { once: true });
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelled = true;
      observer.disconnect();
      window.cancelAnimationFrame(initialScrollFrame);
      window.cancelAnimationFrame(frame);
      window.removeEventListener("load", alignInitialSection);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  function followSection(event: MouseEvent<HTMLAnchorElement>, section: Section, fromMenu = false) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = document.getElementById(section);
    if (!target) return;

    event.preventDefault();
    if (fromMenu) {
      navigationTarget.current = target;
      setMenuOpen(false);
    } else {
      navigateToSection(target);
    }
  }

  const languageLink = (
    <a href={getPathname({ href: "/", locale: oppositeLocale })} hrefLang={oppositeLocale} aria-label={t("switchLanguageLabel")}>
      <LanguagesIcon data-icon="inline-start" aria-hidden="true" />
      <bdi lang={oppositeLocale}>{t("switchLanguage")}</bdi>
    </a>
  );

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b bg-background">
      <div className="site-container flex min-h-[4.25rem] items-center justify-between gap-3 py-2 sm:gap-4">
        <a href="#top" aria-label={name} className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          <Image src={brandAssets.icon192} alt="" width={36} height={36} className="size-9 shrink-0" loading="eager" />
          <span className="min-w-0 text-base leading-6 font-medium rtl:leading-7">{name}</span>
        </a>

        <NavigationMenu dir={direction} viewport={false} aria-label={t("primary")} className="hidden lg:flex">
          <NavigationMenuList>
            {sections.map((section) => (
              <NavigationMenuItem key={section}>
                <NavigationMenuLink asChild className={`min-h-11 justify-center px-2.5 whitespace-nowrap motion-reduce:transition-none xl:px-3.5 ${currentLink}`}>
                  <a href={`#${section}`} aria-current={currentSection === section ? "location" : undefined} onClick={(event) => followSection(event, section)}>{t(section)}</a>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex shrink-0 items-center gap-2">
          <Button variant="ghost" className="hidden min-h-11 sm:inline-flex" asChild>{languageLink}</Button>
          <ThemeToggle />
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="size-11 lg:hidden" aria-label={t("openMenu")}>
                <MenuIcon data-icon="inline-start" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side={locale === "ar" ? "left" : "right"} dir={direction} showCloseButton={false} className="overflow-y-auto" onCloseAutoFocus={(event) => {
              const target = navigationTarget.current;
              if (!target) return;

              event.preventDefault();
              navigationTarget.current = null;
              window.requestAnimationFrame(() => navigateToSection(target));
            }}>
              <SheetHeader className="gap-3">
                <div className="flex items-center justify-between gap-3">
                  <SheetTitle>{name}</SheetTitle>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon" className="size-11" aria-label={t("closeMenu")}>
                      <XIcon data-icon="inline-start" aria-hidden="true" />
                    </Button>
                  </SheetClose>
                </div>
                <SheetDescription>{t("menuDescription")}</SheetDescription>
              </SheetHeader>
              <nav aria-label={t("primary")} className="flex flex-col gap-2 px-4">
                {sections.map((section) => (
                  <Button key={section} variant="ghost" className={`h-auto min-h-12 justify-start py-3 ${currentLink}`} asChild>
                    <a href={`#${section}`} aria-current={currentSection === section ? "location" : undefined} onClick={(event) => followSection(event, section, true)}>{t(section)}</a>
                  </Button>
                ))}
              </nav>
              <SheetFooter>
                <SheetClose asChild>
                  <Button variant="outline" className="min-h-11" asChild>{languageLink}</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
