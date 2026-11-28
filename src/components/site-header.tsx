"use client";

import { LanguagesIcon, MenuIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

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

export function SiteHeader({ name }: { name: string }) {
  const locale = useLocale();
  const t = useTranslations("Navigation");
  const direction = locale === "ar" ? "rtl" : "ltr";
  const oppositeLocale = locale === "ar" ? "en" : "ar";
  const navigationTarget = useRef<Section | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [currentSection, setCurrentSection] = useState<Section>();

  useEffect(() => {
    let frame = 0;

    function updateCurrentSection() {
      frame = 0;
      const { scrollHeight, clientHeight } = document.documentElement;
      if (window.scrollY + clientHeight >= scrollHeight - 2) {
        setCurrentSection("contact");
        return;
      }

      const readingLine = (headerRef.current?.getBoundingClientRect().bottom ?? 0) + 24;
      const visibleSection = sections.findLast((section) => {
        const element = document.getElementById(section);
        return element && element.getBoundingClientRect().top <= readingLine;
      });
      setCurrentSection(visibleSection);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateCurrentSection);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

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
                  <a href={`#${section}`} aria-current={currentSection === section ? "location" : undefined}>{t(section)}</a>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex shrink-0 items-center gap-2">
          <Button variant="ghost" className="hidden min-h-11 sm:inline-flex" asChild>{languageLink}</Button>
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="size-11 lg:hidden" aria-label={t("openMenu")}>
                <MenuIcon data-icon="inline-start" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side={locale === "ar" ? "left" : "right"} dir={direction} showCloseButton={false} className="overflow-y-auto" onCloseAutoFocus={(event) => {
              if (navigationTarget.current) {
                event.preventDefault();
                document.getElementById(navigationTarget.current)?.focus({ preventScroll: true });
                navigationTarget.current = null;
              }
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
                  <SheetClose key={section} asChild>
                    <Button variant="ghost" className={`h-auto min-h-12 justify-start py-3 ${currentLink}`} asChild>
                      <a href={`#${section}`} aria-current={currentSection === section ? "location" : undefined} onClick={() => { navigationTarget.current = section; }}>{t(section)}</a>
                    </Button>
                  </SheetClose>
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
