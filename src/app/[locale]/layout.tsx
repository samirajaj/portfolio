import type { Metadata } from "next";
import localFont from "next/font/local";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { ThemeProvider } from "@/components/theme-provider";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

import "../globals.css";

const arabicFont = localFont({
  src: [
    { path: "../fonts/ibm-plex-sans-arabic-regular.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-sans-arabic-medium.woff2", weight: "500" },
    { path: "../fonts/ibm-plex-sans-arabic-semibold.woff2", weight: "600" },
    { path: "../fonts/ibm-plex-sans-arabic-bold.woff2", weight: "700" },
  ],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.samirajaj.me"),
  applicationName: "Samir Ajaj Portfolio",
  authors: [{ name: "Samir Ajaj", url: "https://www.samirajaj.me" }],
  creator: "Samir Ajaj",
  publisher: "Samir Ajaj",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: "/manifest.webmanifest",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={cn("scroll-pt-[5.5rem] motion-safe:scroll-smooth", locale === "ar" && arabicFont.variable)}
      suppressHydrationWarning
    >
      <body className="font-sans text-base leading-7 antialiased rtl:leading-8">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NextIntlClientProvider>{children}</NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
