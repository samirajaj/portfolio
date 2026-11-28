import type { Metadata } from "next";
import Image from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  Building2Icon,
  CodeXmlIcon,
  ExternalLinkIcon,
  MailIcon,
  SendIcon,
} from "lucide-react";

import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
import { type Locale, routing } from "@/i18n/routing";
import { brandAssets } from "@/lib/assets";
import { formatPortfolioDate, portfolio, projectGroups, type PortfolioPeriod } from "@/lib/portfolio";

const siteUrl = "https://www.samirajaj.me";
const container = "mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-10";
const prose = "max-w-prose text-base leading-7 text-pretty text-muted-foreground rtl:leading-8";

type PageProps = {
  params: Promise<{ locale: string }>;
};

function getLocale(locale: string): Locale {
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return locale;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = getLocale((await params).locale);
  const seo = portfolio.seo[locale];
  const canonical = `${siteUrl}/${locale}`;

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical,
      languages: {
        en: `${siteUrl}/en`,
        ar: `${siteUrl}/ar`,
        "x-default": `${siteUrl}/en`,
      },
    },
    openGraph: {
      type: "profile",
      url: canonical,
      title: seo.title,
      description: seo.description,
      siteName: portfolio.profile.name[locale],
      locale: locale === "ar" ? "ar_SY" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_SY"],
      images: [
        {
          url: brandAssets.openGraph,
          width: 1200,
          height: 630,
          alt: seo.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [brandAssets.openGraph],
    },
    category: "technology",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default async function PortfolioPage({ params }: PageProps) {
  const locale = getLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations();
  const oppositeLocale = locale === "en" ? "ar" : "en";
  const { profile, socials } = portfolio;
  const canonical = `${siteUrl}/${locale}`;
  const emailUrl = `mailto:${socials.email}`;
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${canonical}#profile-page`,
    url: canonical,
    name: portfolio.seo[locale].title,
    description: portfolio.seo[locale].description,
    inLanguage: locale,
    mainEntity: {
      "@type": "Person",
      "@id": `${siteUrl}/#samir-ajaj`,
      name: profile.name[locale],
      alternateName: profile.name[oppositeLocale],
      url: canonical,
      image: `${siteUrl}${brandAssets.avatar}`,
      jobTitle: profile.role[locale],
      description: profile.bio[locale].join("\n\n"),
      email: emailUrl,
      homeLocation: { "@type": "Place", name: profile.location[locale] },
      sameAs: [socials.github, socials.linkedin, socials.telegram],
      knowsAbout: portfolio.coreTechnologies,
    },
    hasPart: portfolio.project.map((project) => {
      const url = project.live ?? project.source;
      const codeRepository = project.status !== "planning" ? project.source : null;

      return {
        "@type": codeRepository ? "SoftwareSourceCode" : "CreativeWork",
        name: project.name[locale],
        description: project.description[locale],
        ...(project.status && { creativeWorkStatus: t("Work.status.planning") }),
        ...(url && { url }),
        ...(project.img && { image: `${siteUrl}${project.img}` }),
        ...(codeRepository && { codeRepository }),
      };
    }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
      }} />
      <Button asChild className="fixed start-4 top-2 z-50 h-auto min-h-11 -translate-y-24 px-4 py-3 focus:translate-y-0">
        <a href="#main-content">{t("Navigation.skip")}</a>
      </Button>
      <SiteHeader name={profile.name[locale]} />

      <main id="main-content" tabIndex={-1}>
        <section id="top" tabIndex={-1} aria-labelledby="hero-title" className="relative isolate overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rtl:-scale-x-100">
            <div className="absolute inset-0 bg-cover bg-left dark:hidden rtl:bg-right lg:bg-center" style={{ backgroundImage: `url(${brandAssets.heroBackgroundLight})` }} />
            <div className="absolute inset-0 hidden bg-cover bg-left dark:block rtl:bg-right lg:bg-center" style={{ backgroundImage: `url(${brandAssets.heroBackgroundDark})` }} />
            <div className="absolute inset-0 bg-background/40 dark:hidden" />
          </div>
          <div className={`${container} relative grid items-center gap-8 py-10 sm:py-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,.65fr)] lg:gap-16 lg:py-16`}>
            <div className="flex min-w-0 flex-col items-start gap-5">
              <div className="flex flex-col gap-1">
                <h1 id="hero-title" className="text-3xl leading-snug font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.5rem] rtl:leading-relaxed rtl:tracking-normal">
                  {profile.name[locale]}
                </h1>
                <p className="text-xl font-medium text-brand">{profile.role[locale]}</p>
                <p className="text-sm text-muted-foreground">{profile.location[locale]}</p>
              </div>
              <p className={prose}>{profile.description[locale]}</p>
              <TechnologyTags technologies={portfolio.coreTechnologies} label={t("Work.builtWith")} variant="secondary" />
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="h-auto min-h-11 px-5 py-3" asChild>
                  <a href="#work">{t("Navigation.work")}<ArrowDownIcon data-icon="inline-end" aria-hidden="true" /></a>
                </Button>
                <Button variant="outline" size="lg" className="h-auto min-h-11 px-5 py-3" asChild>
                  <a href="#contact">{t("Navigation.contact")}<MailIcon data-icon="inline-end" aria-hidden="true" /></a>
                </Button>
              </div>
            </div>
            <div className="relative isolate w-32 justify-self-start overflow-hidden rounded-xl rounded-ss-3xl bg-portrait p-2 sm:w-44 lg:w-full lg:max-w-xs lg:justify-self-end lg:rounded-ss-[4rem] lg:p-5">
              <Image src={brandAssets.pattern} alt="" fill className="pointer-events-none object-cover" />
              <Image src={brandAssets.portrait} alt={t("Hero.portraitAlt")} width={512} height={512} className="relative h-auto w-full object-contain" preload />
            </div>
          </div>
        </section>

        <section id="about" tabIndex={-1} className="py-12 lg:py-16" aria-labelledby="about-title">
          <div className={container}>
            <SectionHeading id="about-title">{t("Navigation.about")}</SectionHeading>
            <div className="mt-5 flex flex-col gap-4">
              {profile.bio[locale].map((paragraph) => <p key={paragraph} className={prose}>{paragraph}</p>)}
            </div>
          </div>
        </section>

        <section id="experience" tabIndex={-1} className="bg-surface py-12 lg:py-16" aria-labelledby="experience-title">
          <div className={`${container} grid items-start gap-8 lg:grid-cols-[minmax(0,.65fr)_minmax(0,1.35fr)] lg:gap-16`}>
            <SectionHeading id="experience-title">{t("Navigation.experience")}</SectionHeading>
            <ItemGroup className="gap-8">
              {portfolio.experience.map(({ id, company, role, period, description, technologies, img }) => (
                <Item key={id} role="listitem" asChild className="items-start gap-4 p-0">
                  <article>
                    <ItemMedia variant="logo">
                      {img ? <Image src={img} alt="" width={48} height={48} /> : <Building2Icon size={24} className="text-brand" aria-hidden="true" />}
                    </ItemMedia>
                    <ItemContent className="gap-2">
                      <ItemTitle><h3><bdi>{company[locale]}</bdi></h3></ItemTitle>
                      <p className="text-base font-medium text-brand">{role[locale]}</p>
                      <DateRange period={period} locale={locale} precision="month" present={t("Period.present")} />
                      <ItemDescription>{description[locale]}</ItemDescription>
                      <TechnologyTags technologies={technologies} label={t("Work.builtWith")} />
                    </ItemContent>
                  </article>
                </Item>
              ))}
            </ItemGroup>
          </div>
        </section>

        <section id="work" tabIndex={-1} className="py-12 lg:py-16" aria-labelledby="work-title">
          <div className={container}>
            <SectionHeading id="work-title">{t("Navigation.work")}</SectionHeading>
            <div className="mt-8 flex flex-col gap-10">
              {projectGroups.map((group) => (
                <div key={group}>
                  <h3 className="text-lg font-semibold">{t(`Work.group.${group}`)}</h3>
                  <div className="mt-4 grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {portfolio.project.filter((project) => project.group === group).map((project) => {
                      const headingId = `project-${project.id}`;
                      const name = project.name[locale];

                      return (
                        <article key={project.id} aria-labelledby={headingId} className="min-w-0">
                          <Card className={project.img ? "gap-5 pt-0" : "gap-5"}>
                            {project.img && (
                              <div className="relative aspect-video overflow-hidden bg-muted">
                                <Image src={project.img} alt={t("Work.preview", { name })} fill sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 767px) calc(100vw - 48px), (max-width: 1023px) calc((100vw - 72px) / 2), (max-width: 1439px) calc((100vw - 128px) / 3), 438px" className="object-cover object-top" />
                              </div>
                            )}
                            <CardHeader className="gap-2 px-5 sm:px-6">
                              <CardTitle><h4 id={headingId}><bdi>{name}</bdi></h4></CardTitle>
                              {project.context && <Badge variant="secondary">{t(`Work.context.${project.context}`)}</Badge>}
                              {project.status && <Badge variant="secondary">{t(`Work.status.${project.status}`)}</Badge>}
                              <CardDescription><p>{project.description[locale]}</p></CardDescription>
                            </CardHeader>
                            <CardContent className="px-5 pb-1 sm:px-6">
                              {project.plannedTechnologies ? (
                                <div className="flex flex-col gap-2">
                                  <p id={`${headingId}-planned`} className="text-sm font-medium">{t("Work.plannedTechnologies")}</p>
                                  <TechnologyTags technologies={project.plannedTechnologies} labelledBy={`${headingId}-planned`} />
                                </div>
                              ) : (
                                <TechnologyTags technologies={project.technologies} label={t("Work.builtWith")} />
                              )}
                            </CardContent>
                            {(project.live || project.source) && (
                              <CardFooter className="flex-wrap gap-2 px-5 sm:px-6">
                                {project.live && (
                                  <Button variant="outline" className="min-h-11" asChild>
                                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                                      {t("Work.live")}<ExternalLinkIcon data-icon="inline-end" aria-hidden="true" />
                                      <span className="sr-only"> – <bdi>{name}</bdi></span>
                                    </a>
                                  </Button>
                                )}
                                {project.source && (
                                  <Button variant="ghost" className="min-h-11" asChild>
                                    <a href={project.source} target="_blank" rel="noopener noreferrer">
                                      {t(project.status === "planning" ? "Work.projectSource" : "Work.source")}
                                      <span className="sr-only"> – <bdi>{name}</bdi></span>
                                    </a>
                                  </Button>
                                )}
                              </CardFooter>
                            )}
                          </Card>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-center">
              <Button variant="ghost" className="min-h-11" asChild>
                <a href={socials.github} target="_blank" rel="noopener noreferrer">
                  <CodeXmlIcon data-icon="inline-start" aria-hidden="true" />{t("Work.more")}
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section id="skills" tabIndex={-1} className="bg-surface py-12 lg:py-16" aria-labelledby="skills-title">
          <div className={container}>
            <SectionHeading id="skills-title">{t("Navigation.skills")}</SectionHeading>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {portfolio.skills.map(({ id, title, description, technologies, academicTechnologies }) => (
                <Card key={id} className="min-w-0 gap-4 py-5">
                  <CardHeader className="gap-2 px-5">
                    <CardTitle><h3>{title[locale]}</h3></CardTitle>
                    <CardDescription><p>{description[locale]}</p></CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-3 px-5">
                    <TechnologyTags technologies={technologies} label={t("Work.builtWith")} />
                    {academicTechnologies && (
                      <div className="flex flex-wrap items-center gap-2">
                        <p id={`${id}-academic`} className="text-sm text-muted-foreground">{t("Skills.academic")}</p>
                        <TechnologyTags technologies={academicTechnologies} labelledBy={`${id}-academic`} />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="education" tabIndex={-1} className="py-12 lg:py-16" aria-labelledby="education-title">
          <div className={container}>
            <SectionHeading id="education-title">{t("Navigation.education")}</SectionHeading>
            <ItemGroup className="mt-8 grid gap-5 md:grid-cols-2">
              {portfolio.education.map(({ id, institution, school, field, period, img }) => (
                <Item key={id} variant="outline" role="listitem" asChild className="items-start gap-4 p-5">
                  <article>
                    <ItemMedia variant="logo">
                      <Image src={img} alt="" width={48} height={48} />
                    </ItemMedia>
                    <ItemContent className="gap-2">
                      <ItemTitle><h3>{institution[locale]}</h3></ItemTitle>
                      {school && <p className="text-sm text-muted-foreground">{school[locale]}</p>}
                      <ItemDescription>{field[locale]}</ItemDescription>
                      <DateRange period={period} locale={locale} precision="year" present={t("Period.present")} />
                      <Badge variant="secondary" className="h-auto">{t(`Education.status.${period.status}`)}</Badge>
                    </ItemContent>
                  </article>
                </Item>
              ))}
            </ItemGroup>
          </div>
        </section>

        <section id="contact" tabIndex={-1} className="bg-surface py-12 lg:py-16" aria-labelledby="contact-title">
          <div className={container}>
            <SectionHeading id="contact-title">{t("Navigation.contact")}</SectionHeading>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Button size="lg" className="h-auto min-h-11 px-5 py-3" asChild>
                <a href={emailUrl}><MailIcon data-icon="inline-start" aria-hidden="true" />{t("Contact.email")}</a>
              </Button>
              <Button variant="ghost" className="min-h-11" asChild>
                <a href={socials.github} target="_blank" rel="noopener noreferrer"><bdi>{t("Contact.github")}</bdi></a>
              </Button>
              <Button variant="ghost" className="min-h-11" asChild>
                <a href={socials.linkedin} target="_blank" rel="noopener noreferrer"><bdi>{t("Contact.linkedin")}</bdi></a>
              </Button>
              <Button variant="ghost" className="min-h-11" asChild>
                <a href={socials.telegram} target="_blank" rel="noopener noreferrer"><SendIcon data-icon="inline-start" aria-hidden="true" />{t("Contact.telegram")}</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${container} flex flex-col items-start justify-between gap-3 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center`}>
        <p>{t("Footer.copyright", { year: String(new Date().getUTCFullYear()), name: profile.name[locale] })}</p>
        <Button variant="ghost" className="min-h-11" asChild>
          <a href="#top">{t("Footer.backToTop")}<ArrowUpIcon data-icon="inline-end" aria-hidden="true" /></a>
        </Button>
      </footer>
    </>
  );
}

function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="text-2xl leading-snug font-semibold tracking-tight text-balance md:text-[1.75rem] rtl:leading-relaxed rtl:tracking-normal">
      {children}
    </h2>
  );
}

function TechnologyTags({
  technologies,
  label,
  labelledBy,
  variant = "outline",
}: {
  technologies: string[];
  label?: string;
  labelledBy?: string;
  variant?: "secondary" | "outline";
}) {
  return (
    <ul role="list" aria-label={label} aria-labelledby={labelledBy} className="flex flex-wrap gap-2">
      {technologies.map((technology) => (
        <li key={technology}><Badge variant={variant}><bdi>{technology}</bdi></Badge></li>
      ))}
    </ul>
  );
}

function DateRange({
  period,
  locale,
  precision,
  present,
}: {
  period: PortfolioPeriod;
  locale: Locale;
  precision: "year" | "month";
  present: string;
}) {
  return (
    <p className="text-sm text-muted-foreground">
      <bdi dir={precision === "year" && period.end ? "ltr" : undefined}>
        <time dateTime={period.start}>{formatPortfolioDate(period.start, locale, precision)}</time>
        {precision === "year" ? "–" : " – "}
        {period.status === "current" || period.status === "enrolled" ? present : (
          <time dateTime={period.end}>{formatPortfolioDate(period.end, locale, precision)}</time>
        )}
      </bdi>
    </p>
  );
}
