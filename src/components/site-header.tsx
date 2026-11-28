"use client";

import { LanguagesIcon, MenuIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";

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

export function SiteHeader({ name }: { name: string }) {
  const locale = useLocale();
  const t = useTranslations("Navigation");
  const direction = locale === "ar" ? "rtl" : "ltr";
  const oppositeLocale = locale === "ar" ? "en" : "ar";
  const navigationTarget = useRef<string | null>(null);

  const languageLink = (
    <a href={getPathname({ href: "/", locale: oppositeLocale })} hrefLang={oppositeLocale} lang={oppositeLocale} aria-label={t("switchLanguageLabel")}>
      <LanguagesIcon data-icon="inline-start" aria-hidden="true" />
      <bdi>{t("switchLanguage")}</bdi>
    </a>
  );

  return (
    <header className="sticky top-0 z-40 border-b bg-background shadow-xs">
      <div className="mx-auto flex min-h-20 w-full max-w-[90rem] items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-10">
        <a href="#top" aria-label={name} className="flex min-h-11 min-w-0 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          <Image src={brandAssets.icon192} alt="" width={44} height={44} className="size-11 shrink-0" loading="eager" />
          <span className="min-w-0 text-base leading-6 font-medium rtl:leading-7">{name}</span>
        </a>

        <NavigationMenu dir={direction} viewport={false} aria-label={t("primary")} className="hidden xl:flex">
          <NavigationMenuList className="gap-1">
            {sections.map((section) => (
              <NavigationMenuItem key={section}>
                {section === "contact" ? (
                  <Button className="ms-1 min-h-11 px-5" asChild>
                    <a href="#contact">{t(section)}</a>
                  </Button>
                ) : (
                  <NavigationMenuLink asChild className="min-h-11 justify-center px-4 motion-reduce:transition-none">
                    <a href={`#${section}`}>{t(section)}</a>
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex shrink-0 items-center gap-2">
          <Button variant="outline" className="hidden min-h-11 sm:inline-flex" asChild>{languageLink}</Button>
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="size-11 xl:hidden" aria-label={t("openMenu")}>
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
                    <Button variant={section === "contact" ? "default" : "ghost"} className="h-auto min-h-12 justify-start py-3" asChild>
                      <a href={`#${section}`} onClick={() => { navigationTarget.current = section; }}>{t(section)}</a>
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
