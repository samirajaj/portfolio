import type { Metadata } from "next";
import Image from "next/image";
import { hasLocale } from "next-intl";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckCircle2Icon,
  CodeXmlIcon,
  ContactIcon,
  ExternalLinkIcon,
  LanguagesIcon,
  MailIcon,
  SendIcon,
  GlobeIcon,
  ShoppingBagIcon,
  LayoutDashboardIcon,
  SmartphoneIcon,
} from "lucide-react";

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
import { Separator } from "@/components/ui/separator";
import { SiteHeader } from "@/components/site-header";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
import { type Locale, routing } from "@/i18n/routing";
import { localize, portfolio } from "@/lib/portfolio";
import { brandAssets } from "@/lib/assets";

const siteUrl = "https://www.samirajaj.me";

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
    keywords:
      locale === "ar"
        ? [
            "سمير عجاج",
            "مطور ويب",
            "مطور ويب متكامل",
            "مطور Next.js",
            "مطور React",
            "مطور ASP.NET Core",
            "مطور برمجيات دمشق",
          ]
        : [
            "Samir Ajaj",
            "full-stack web developer",
            "Next.js developer",
            "React developer",
            "ASP.NET Core developer",
            "software developer Damascus",
          ],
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
      siteName: "Samir Ajaj",
      locale: locale === "ar" ? "ar_SY" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_SY"],
      images: [
        {
          url: brandAssets.openGraph,
          width: 1200,
          height: 630,
          alt: `${portfolio.profile.name[locale]} — ${portfolio.profile.role[locale]}`,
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
  const format = await getFormatter();
  const oppositeLocale: Locale = locale === "en" ? "ar" : "en";
  const projects = portfolio.project.filter((project) => project.featured);
  const formatMonth = (value: string) =>
    format.dateTime(new Date(`${value}-01T00:00:00Z`), {
      year: "numeric", month: "short", timeZone: "UTC",
    });
  const formatPeriod = (start: string, end: string | null) =>
    `${formatMonth(start)} — ${end ? formatMonth(end) : t("Experience.present")}`;
  const services = [
    { id: "websites", icon: GlobeIcon },
    { id: "stores", icon: ShoppingBagIcon },
    { id: "platforms", icon: LayoutDashboardIcon },
  ] as const;
  const steps = ["discover", "build", "launch"] as const;
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/${locale}#profile-page`,
    url: `${siteUrl}/${locale}`,
    name: portfolio.seo[locale].title,
    description: portfolio.seo[locale].description,
    inLanguage: locale,
    mainEntity: {
      "@type": "Person",
      "@id": `${siteUrl}/#samir-ajaj`,
      name: portfolio.profile.name[locale],
      alternateName: portfolio.profile.name[oppositeLocale],
      url: `${siteUrl}/${locale}`,
      image: `${siteUrl}${brandAssets.avatar}`,
      jobTitle: portfolio.profile.role[locale],
      description: portfolio.profile.bio[locale],
      email: `mailto:${portfolio.email}`,
      homeLocation: { "@type": "Place", name: portfolio.profile.location[locale] },
      sameAs: [portfolio.github, portfolio.linkedin, portfolio.telegram],
      knowsAbout: portfolio.coreTechnologies,
    },
    hasPart: projects.map((project) => ({
      "@type": "SoftwareSourceCode",
      name: project.name,
      description: localize(project.summary!, locale),
      image: `${siteUrl}${project.img}`,
      url: project.live ?? project.source,
      codeRepository: project.source,
      author: { "@id": `${siteUrl}/#samir-ajaj` },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
      }} />
      <Button asChild className="fixed start-4 top-2 z-50 h-auto min-h-11 -translate-y-24 px-4 py-3 focus:translate-y-0">
        <a href="#main-content">{t("Navigation.skip")}</a>
      </Button>
      <SiteHeader name={portfolio.profile.name[locale]} />

      <main id="main-content" tabIndex={-1}>
        <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rtl:-scale-x-100">
            <Image src={brandAssets.heroBackgroundLight} alt="" fill sizes="100vw" className="object-cover object-left dark:hidden rtl:object-right lg:object-center" />
            <Image src={brandAssets.heroBackgroundDark} alt="" fill sizes="100vw" className="hidden object-cover object-left dark:block rtl:object-right lg:object-center" />
            <div className="absolute inset-0 bg-background/40 dark:hidden" />
          </div>
          <div className="relative mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-10 grid items-center gap-8 py-10 sm:py-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,.65fr)] lg:gap-16 lg:py-16">
            <div className="flex min-w-0 flex-col items-start gap-5">
              <p className="text-sm font-medium text-brand">{t("Hero.eyebrow")}</p>
              <p className="text-base font-medium">{t("Hero.intro", { name: portfolio.profile.name[locale] })}</p>
              <h1 id="hero-title" className="max-w-[24ch] text-3xl leading-snug font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.5rem] rtl:leading-relaxed rtl:tracking-normal">
                <span className="sr-only">{portfolio.profile.name[locale]} — </span>
                {portfolio.profile.headline[locale]}
              </h1>
              <p className="max-w-prose text-base leading-7 text-pretty text-muted-foreground rtl:leading-8">{portfolio.profile.description[locale]}</p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="h-auto min-h-11 px-5 py-3" asChild>
                  <a href="#work">{t("Hero.viewWork")}<ArrowDownIcon data-icon="inline-end" aria-hidden="true" /></a>
                </Button>
                <Button variant="outline" size="lg" className="h-auto min-h-11 px-5 py-3" asChild>
                  <a href="#contact">{t("Hero.contact")}<MailIcon data-icon="inline-end" aria-hidden="true" /></a>
                </Button>
              </div>
              <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground rtl:leading-loose"><CheckCircle2Icon className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />{portfolio.profile.availability[locale]}</p>
            </div>
            <figure className="grid w-full max-w-sm grid-cols-[6rem_minmax(0,1fr)] items-center gap-3 justify-self-start lg:flex lg:max-w-xs lg:flex-col lg:items-stretch lg:justify-self-end">
              <div className="relative isolate overflow-hidden rounded-xl rounded-ss-3xl bg-portrait p-2 lg:rounded-ss-[4rem] lg:p-5">
                <Image src={brandAssets.pattern} alt="" aria-hidden="true" fill className="pointer-events-none object-cover" />
                <Image src={brandAssets.portrait} alt={t("Hero.portraitAlt")} width={512} height={512} className="relative h-auto w-full object-contain" priority />
              </div>
              <figcaption className="flex min-w-0 flex-col gap-1">
                <span className="text-base leading-relaxed font-semibold rtl:leading-loose">{portfolio.profile.name[locale]}</span>
                <span className="text-base leading-7 text-pretty text-muted-foreground rtl:leading-8">{t("Hero.caption")}</span>
              </figcaption>
            </figure>
          </div>
          <div className="relative mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-10">
            <Separator />
            <ul className="grid gap-4 py-5 text-sm text-muted-foreground sm:grid-cols-3" aria-label={t("Trust.label")}>
              <li className="flex items-center gap-2"><LanguagesIcon className="size-4 shrink-0 text-brand" aria-hidden="true" />{t("Trust.bilingual")}</li>
              <li className="flex items-center gap-2"><SmartphoneIcon className="size-4 shrink-0 text-brand" aria-hidden="true" />{t("Trust.responsive")}</li>
              <li className="flex items-center gap-2"><CheckCircle2Icon className="size-4 shrink-0 text-brand" aria-hidden="true" />{t("Trust.complete")}</li>
            </ul>
          </div>
        </section>

        <section id="work" tabIndex={-1} className="py-12 lg:py-16" aria-labelledby="work-title">
          <div className="mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-10">
            <SectionHeading eyebrow={t("Work.eyebrow")} title={t("Work.title")} description={t("Work.description")} id="work-title" />
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {projects.map((project, index) => (
                <article key={project.name} aria-labelledby={`project-${index}`} className="min-w-0">
                  <Card className="h-full gap-6 pt-0">
                    <div className="relative aspect-video overflow-hidden bg-muted">
                      <Image src={project.img} alt={t("Work.preview", { name: project.name })} fill sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 767px) calc(100vw - 48px), (max-width: 1023px) calc((100vw - 72px) / 2), (max-width: 1439px) calc((100vw - 104px) / 2), 668px" className="object-cover object-top" />
                    </div>
                    <CardHeader className="gap-3 px-6">
                      <div><Badge variant="secondary">{localize(project.category!, locale)}</Badge></div>
                      <CardTitle><h3 id={`project-${index}`}><bdi>{project.name}</bdi></h3></CardTitle>
                      <CardDescription>{localize(project.summary!, locale)}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-2 px-6">
                      <span className="sr-only">{t("Work.builtWith")}</span>
                      {project.stack.frameworks.slice(0, 2).map((technology) => (
                        <Badge key={technology} variant="outline"><bdi>{technology}</bdi></Badge>
                      ))}
                    </CardContent>
                    <CardFooter className="mt-auto flex-wrap justify-between gap-2 px-6">
                      {project.live && (
                        <Button variant="outline" className="min-h-11" asChild>
                          <a href={project.live} target="_blank" rel="noopener noreferrer">
                            {t("Work.live")}<ExternalLinkIcon data-icon="inline-end" aria-hidden="true" />
                            <span className="sr-only"> — {project.name}</span>
                          </a>
                        </Button>
                      )}
                      <Button variant="ghost" className="min-h-11" asChild>
                        <a href={project.source} target="_blank" rel="noopener noreferrer">
                          {t("Work.source")}<span className="sr-only"> — {project.name}</span>
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                </article>
              ))}
            </div>
            <div className="mt-6 flex justify-center">
              <Button variant="ghost" className="min-h-11" asChild>
                <a href={portfolio.github} target="_blank" rel="noopener noreferrer">
                  <CodeXmlIcon data-icon="inline-start" aria-hidden="true" />{t("Work.more")}
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section id="services" tabIndex={-1} className="py-12 lg:py-16 bg-surface" aria-labelledby="services-title">
          <div className="mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-10">
            <SectionHeading eyebrow={t("Services.eyebrow")} title={t("Services.title")} description={t("Services.description")} id="services-title" />
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {services.map(({ id, icon: Icon }) => (
                <Card key={id} className="gap-4 py-6">
                  <CardHeader className="gap-4 px-6">
                    <div><Badge variant="secondary"><Icon aria-hidden="true" /></Badge></div>
                    <CardTitle><h3>{t(`Services.items.${id}.title`)}</h3></CardTitle>
                  </CardHeader>
                  <CardContent className="px-6">
                    <p className="max-w-prose text-base leading-7 text-pretty text-muted-foreground rtl:leading-8">{t(`Services.items.${id}.description`)}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="mt-6 max-w-prose text-sm leading-7 text-muted-foreground rtl:leading-8">{t("Services.note")}</p>
          </div>
        </section>

        <section className="py-12 lg:py-16" aria-labelledby="process-title">
          <div className="mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-10">
            <SectionHeading eyebrow={t("Process.eyebrow")} title={t("Process.title")} description={t("Process.description")} id="process-title" />
            <ItemGroup role="list" className="mt-8 grid gap-5 lg:grid-cols-3">
              {steps.map((step, index) => (
                <Item key={step} variant="outline" role="listitem" className="items-start p-5">
                  <ItemMedia>
                    <Badge variant="secondary">{format.number(index + 1, { minimumIntegerDigits: 2 })}</Badge>
                  </ItemMedia>
                  <ItemContent className="gap-2">
                    <ItemTitle><h3>{t(`Process.items.${step}.title`)}</h3></ItemTitle>
                    <ItemDescription>{t(`Process.items.${step}.description`)}</ItemDescription>
                  </ItemContent>
                </Item>
              ))}
            </ItemGroup>
          </div>
        </section>

        <section id="experience" tabIndex={-1} className="py-12 lg:py-16 bg-surface" aria-labelledby="experience-title">
          <div className="mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-10 grid gap-8 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <SectionHeading eyebrow={t("Experience.eyebrow")} title={t("Experience.title")} description={t("Experience.description")} id="experience-title" />
            <ItemGroup className="gap-6">
              {portfolio.experience.map((experience) => (
                <Item key={experience.period.start} role="listitem" asChild className="items-start gap-4 p-0">
                  <article>
                    <ItemMedia variant="logo">
                      <Image src={experience.img} alt="" width={56} height={56} />
                    </ItemMedia>
                    <ItemContent className="gap-2">
                      <p className="text-sm text-muted-foreground">{formatPeriod(experience.period.start, experience.period.end)}</p>
                      <ItemTitle><h3>{localize(experience.role, locale)}</h3></ItemTitle>
                      <p className="text-sm text-brand">
                        {experience.company && <><bdi>{localize(experience.company, locale)}</bdi><span aria-hidden="true"> · </span></>}
                        {localize(experience.type, locale)}
                      </p>
                      <ItemDescription>{localize(experience.description, locale)}</ItemDescription>
                    </ItemContent>
                  </article>
                </Item>
              ))}
            </ItemGroup>
          </div>
        </section>

        <section id="about" tabIndex={-1} className="py-12 lg:py-16" aria-labelledby="about-title">
          <div className="mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionHeading eyebrow={t("About.eyebrow")} title={t("About.title")} description={portfolio.profile.bio[locale]} id="about-title" />
                <Button variant="outline" className="mt-6 min-h-11 px-5" asChild>
                  <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer">
                    <ContactIcon data-icon="inline-start" aria-hidden="true" />{t("About.linkedin")}
                  </a>
                </Button>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle><h3>{t("Education.title")}</h3></CardTitle>
                </CardHeader>
                <CardContent>
                  <ItemGroup>
                    {portfolio.education.map((education) => (
                      <Item key={education.institution.en} role="listitem" asChild className="items-start gap-3 p-0">
                        <article>
                          <ItemMedia variant="logo">
                            <Image src={education.img} alt="" width={48} height={48} />
                          </ItemMedia>
                          <ItemContent className="gap-2">
                            <ItemTitle><h4>{localize(education.institution, locale)}</h4></ItemTitle>
                            <ItemDescription>{localize(education.degree, locale)} · {localize(education.field, locale)}</ItemDescription>
                            {education.school && <p className="text-sm text-muted-foreground">{localize(education.school, locale)}</p>}
                            <p className="text-sm leading-relaxed text-muted-foreground rtl:leading-loose">
                              {formatMonth(education.period.start)} — {t("Education.expected")}: {formatMonth(education.period.end)}
                            </p>
                          </ItemContent>
                        </article>
                      </Item>
                    ))}
                  </ItemGroup>
                </CardContent>
              </Card>
            </div>
            <Separator className="my-10" />
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div><h3 className="text-base font-semibold">{t("About.technologyTitle")}</h3><p className="max-w-prose text-base leading-7 text-pretty text-muted-foreground rtl:leading-8">{t("About.technologyDescription")}</p></div>
              <ul className="flex max-w-xl flex-wrap gap-2" aria-label={t("Work.builtWith")}>
                {portfolio.coreTechnologies.map((technology) => <li key={technology}><Badge variant="secondary"><bdi>{technology}</bdi></Badge></li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" tabIndex={-1} className="bg-surface py-12 lg:py-16" aria-labelledby="contact-title">
          <div className="mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col items-start gap-3">
              <p className="text-sm font-medium text-brand">{t("Contact.eyebrow")}</p>
              <h2 id="contact-title" className="text-2xl leading-snug font-semibold tracking-tight text-balance md:text-[1.75rem] rtl:leading-relaxed rtl:tracking-normal">{t("Contact.title")}</h2>
              <p className="max-w-prose text-base leading-7 text-pretty text-muted-foreground rtl:leading-8">{t("Contact.description")}</p>
            </div>
            <div className="flex min-w-0 flex-col items-start gap-3">
              <Button size="lg" className="h-auto min-h-11 px-5 py-3" asChild>
                <a href={`mailto:${portfolio.email}`}><MailIcon data-icon="inline-start" aria-hidden="true" />{t("Contact.email")}</a>
              </Button>
              <Button variant="link" className="h-auto min-h-11 max-w-full justify-start px-0 whitespace-normal [overflow-wrap:anywhere]" asChild><a dir="ltr" href={`mailto:${portfolio.email}`}>{portfolio.email}</a></Button>
              <p className="max-w-prose text-sm leading-relaxed text-muted-foreground rtl:leading-loose">{t("Contact.note")}</p>
              <div className="flex flex-wrap gap-1">
                <Button variant="ghost" className="min-h-11" asChild><a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer">{t("Contact.linkedin")}</a></Button>
                <Button variant="ghost" className="min-h-11" asChild><a href={portfolio.telegram} target="_blank" rel="noopener noreferrer"><SendIcon data-icon="inline-start" aria-hidden="true" />{t("Contact.telegram")}</a></Button>
                <Button variant="ghost" className="min-h-11" asChild><a href={portfolio.github} target="_blank" rel="noopener noreferrer">{t("Contact.github")}</a></Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-10 flex flex-col items-start justify-between gap-3 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} {portfolio.profile.name[locale]}. {t("Footer.rights")}</p>
        <Button variant="ghost" className="min-h-11" asChild>
          <a href="#top">{t("Footer.backToTop")}<ArrowUpIcon data-icon="inline-end" aria-hidden="true" /></a>
        </Button>
      </footer>
    </>
  );
}

function SectionHeading({ eyebrow, title, description, id }: {
  eyebrow: string; title: string; description?: string; id: string;
}) {
  return (
    <div className="flex max-w-prose flex-col items-start gap-3">
      <p className="text-sm font-medium text-brand">{eyebrow}</p>
      <h2 id={id} className="text-2xl leading-snug font-semibold tracking-tight text-balance md:text-[1.75rem] rtl:leading-relaxed rtl:tracking-normal">{title}</h2>
      {description && <p className="max-w-prose text-base leading-7 text-pretty text-muted-foreground rtl:leading-8">{description}</p>}
    </div>
  );
}
