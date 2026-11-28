import type { Metadata } from "next";
import Image from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BlocksIcon,
  CloudUploadIcon,
  DatabaseIcon,
  ExternalLinkIcon,
  GitPullRequestIcon,
  PanelsTopLeftIcon,
  ServerIcon,
  type LucideIcon,
} from "lucide-react";

import { PortfolioMotion } from "@/components/portfolio-motion";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { type Locale, routing } from "@/i18n/routing";
import { brandAssets } from "@/lib/assets";
import { formatPortfolioDate, portfolio, type PortfolioPeriod } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

const siteUrl = "https://www.samirajaj.me";
const prose = "max-w-prose text-base leading-7 text-pretty text-muted-foreground rtl:max-w-[62ch] rtl:leading-8";
const featureProse = "feature-muted max-w-[54ch] text-base leading-7 text-pretty rtl:leading-8";
const entryTitle = "text-lg leading-snug font-semibold text-pretty rtl:leading-relaxed";
const textLink = "min-h-11 justify-start px-0 underline decoration-foreground/40 underline-offset-4 hover:text-brand hover:decoration-current";
const skillIcons: Partial<Record<string, LucideIcon>> = {
  frontend: PanelsTopLeftIcon,
  backend: ServerIcon,
  databases: DatabaseIcon,
  "system-design": BlocksIcon,
  testing: GitPullRequestIcon,
  deployment: CloudUploadIcon,
};

type PageProps = {
  params: Promise<{ locale: string }>;
};

type Project = (typeof portfolio.project)[number];
type Translate = Awaited<ReturnType<typeof getTranslations>>;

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
        description: [project.description[locale], project.contribution?.[locale]].filter(Boolean).join(" "),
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
        <PortfolioMotion />
        <section id="top" tabIndex={-1} aria-labelledby="hero-title" className="relative isolate overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="hero-light-art absolute inset-0 -scale-x-100 bg-cover bg-right opacity-55 dark:hidden rtl:scale-x-100 md:bg-center" style={{ backgroundImage: `url(${brandAssets.heroBackgroundLight})` }} />
            <div className="hero-dark-art absolute inset-0 hidden dark:block">
              <div className="hero-watermark" style={{ maskImage: `url(${brandAssets.portrait})` }} />
            </div>
          </div>
          <div className="site-container relative grid grid-cols-[minmax(0,1fr)_clamp(4.75rem,23vw,9rem)] items-center gap-x-3 gap-y-5 py-11 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500 md:grid-cols-[minmax(0,1fr)_clamp(20rem,30vw,23rem)] md:gap-x-8 md:py-16 lg:gap-x-16 lg:py-20">
            <div className="contents md:flex md:flex-col md:items-start md:gap-6">
              <div className="col-start-1 row-start-1 flex min-w-0 flex-col gap-1">
                <h1 id="hero-title" className="text-[clamp(2rem,8.7vw,3rem)] leading-[1.1] font-semibold tracking-tight sm:text-5xl lg:text-[clamp(3rem,5vw,4rem)] rtl:leading-[1.4] rtl:tracking-normal">
                  {profile.name[locale]}
                </h1>
                <p className="text-[1.375rem] leading-snug font-medium text-brand md:text-2xl rtl:leading-normal">{profile.role[locale]}</p>
                <p className="mt-1 text-sm text-muted-foreground">{profile.location[locale]}</p>
              </div>
              <p className={`${prose} col-span-2 md:max-w-[53ch] rtl:md:max-w-[58ch]`}>{profile.description[locale]}</p>
              <div className="col-span-2 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Button size="lg" className="h-auto min-h-11 px-5 py-3" asChild>
                  <a href="#work">{t("Navigation.work")}<ArrowDownIcon data-icon="inline-end" aria-hidden="true" /></a>
                </Button>
                <Button variant="link" className={textLink} asChild>
                  <a href="#contact">{t("Navigation.contact")}</a>
                </Button>
              </div>
            </div>
            <div className="relative isolate col-start-2 row-start-1 overflow-hidden rounded-xl rounded-ss-3xl bg-portrait p-1.5 motion-safe:animate-in motion-safe:zoom-in-95 motion-safe:duration-700 md:rounded-ss-[4rem] md:p-6">
              <Image src={brandAssets.pattern} alt="" fill className="pointer-events-none object-cover" />
              <Image src={brandAssets.portrait} alt={t("Hero.portraitAlt")} width={512} height={512} className="relative h-auto w-full object-contain rtl:-scale-x-100" preload />
            </div>
          </div>
        </section>

        <PortfolioSection id="about" title={t("Navigation.about")} className="portfolio-about" split>
          <div data-portfolio-reveal="intro" className="about-intro max-w-[54ch] text-lg leading-8 text-pretty sm:text-xl rtl:leading-9">
            {profile.bio[locale].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </PortfolioSection>

        <section id="experience" tabIndex={-1} aria-labelledby="experience-title">
          <div className="site-container pt-14 pb-8 sm:pt-16 lg:pt-20">
            <SectionHeading id="experience-title">{t("Navigation.experience")}</SectionHeading>
          </div>
          <ul role="list" className="grid gap-px bg-border">
            {portfolio.experience.map(({ id, company, role, period, description, technologies, media }) => (
              <li key={id} className="min-w-0">
                <article aria-labelledby={`experience-${id}`} className="feature-panel experience-feature" data-organization={id} data-feature-layout="wide" data-has-image>
                  <FeatureImage src={media.image} alt={media.alt[locale]} sizes="100vw" />
                  <div className="site-container feature-copy">
                    <div data-portfolio-reveal="cover" className="flex flex-col items-start gap-4 md:max-w-[56%]">
                      <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                        <Image src={media.logo} alt="" width={56} height={56} className="feature-logo mt-1 size-12 shrink-0 object-contain p-2 sm:size-14" />
                        <div className="flex min-w-0 flex-col gap-1">
                          <h3 id={`experience-${id}`} className="text-xl leading-snug font-semibold text-balance sm:text-2xl rtl:leading-relaxed"><bdi>{company[locale]}</bdi></h3>
                          <p className="text-sm font-medium text-portrait">{role[locale]}</p>
                          <DateRange period={period} locale={locale} precision="month" present={t("Period.present")} className="feature-muted" />
                        </div>
                      </div>
                      <p className={featureProse}>{description[locale]}</p>
                      <TechnologyList technologies={technologies} label={t("Work.builtWith")} className="feature-muted feature-technologies" />
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <PortfolioSection id="work" title={t("Navigation.work")} className="portfolio-work">
          <div className="flex flex-col gap-12 sm:gap-16">
            <div>
              <h3 className="text-lg font-semibold">{t("Work.group.professional")}</h3>
              <ul role="list" className="mt-5 grid gap-px bg-border">
                {portfolio.project.filter(({ group }) => group === "professional").map((project) => (
                  <li key={project.id} className="min-w-0">
                    <ProjectFeature project={project} locale={locale} t={t} />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold">{t("Work.group.personal")}</h3>
              <ul role="list" className="mt-5 grid gap-px bg-border lg:grid-cols-[minmax(0,.87fr)_minmax(0,1.13fr)]">
                {portfolio.project.filter(({ group }) => group === "personal").map((project) => (
                  <li key={project.id} className="min-w-0 lg:first:row-span-2">
                    <ProjectFeature project={project} locale={locale} t={t} />
                  </li>
                ))}
              </ul>
              <Button variant="link" className={`${textLink} mt-4`} asChild>
                <a href={socials.github} target="_blank" rel="noopener noreferrer">
                  {t("Work.more")}<ExternalLinkIcon data-icon="inline-end" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </PortfolioSection>

        <PortfolioSection id="skills" title={t("Navigation.skills")} className="portfolio-skills">
          <ul role="list" className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-10">
            {portfolio.skills.map(({ id, title, description, technologies, academicTechnologies }) => {
              const Icon = skillIcons[id];

              return (
                <li key={id} data-portfolio-reveal="skill" className="flex min-w-0 flex-col items-start gap-2">
                  <div className="flex items-center gap-2.5">
                    {Icon && (
                      <span className="skill-icon grid size-8 shrink-0 place-items-center rounded-md bg-secondary text-brand">
                        <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    )}
                    <h3 className={entryTitle}>{title[locale]}</h3>
                  </div>
                  <p className={prose}>{description[locale]}</p>
                  <TechnologyList technologies={technologies} label={t("Work.builtWith")} />
                  {academicTechnologies && (
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <p id={`${id}-academic`} className="text-sm font-medium text-muted-foreground">{t("Skills.academic")}</p>
                      <TechnologyList technologies={academicTechnologies} labelledBy={`${id}-academic`} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </PortfolioSection>

        <PortfolioSection id="education" title={t("Navigation.education")} split>
          <ul role="list" data-portfolio-reveal="timeline" className="education-timeline grid gap-8">
            {portfolio.education.map(({ id, institution, school, field, period, img }) => (
              <li key={id} className="education-stop">
                <article className="flex items-start gap-3">
                  <Image src={img} alt="" width={42} height={42} className="mt-1 size-10 shrink-0 rounded-md border bg-logo object-contain p-0.5" />
                  <div className="flex min-w-0 flex-col items-start gap-1">
                    <h3 className={entryTitle}>{institution[locale]}</h3>
                    {school && <p className="text-sm text-muted-foreground">{school[locale]}</p>}
                    <p className={prose}>{field[locale]}</p>
                    <DateRange period={period} locale={locale} precision="year" present={t("Period.present")} />
                    <Badge variant="secondary" className="mt-1 h-auto">{t(`Education.status.${period.status}`)}</Badge>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </PortfolioSection>

        <PortfolioSection id="contact" title={t("Navigation.contact")} className="portfolio-contact" split>
          <div data-portfolio-reveal="links" className="contact-links flex flex-wrap items-center gap-x-7 gap-y-1">
            <Button variant="link" className={textLink} asChild>
              <a href={emailUrl}>{t("Contact.email")}</a>
            </Button>
            <Button variant="link" className={textLink} asChild>
              <a href={socials.github} target="_blank" rel="noopener noreferrer"><bdi>{t("Contact.github")}</bdi></a>
            </Button>
            <Button variant="link" className={textLink} asChild>
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer"><bdi>{t("Contact.linkedin")}</bdi></a>
            </Button>
            <Button variant="link" className={textLink} asChild>
              <a href={socials.telegram} target="_blank" rel="noopener noreferrer">{t("Contact.telegram")}</a>
            </Button>
          </div>
        </PortfolioSection>
      </main>

      <footer className="site-container">
        <Separator />
        <div className="flex flex-col items-start justify-between gap-2 py-5 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>{t("Footer.copyright", { year: String(new Date().getUTCFullYear()), name: profile.name[locale] })}</p>
          <Button variant="link" className={textLink} asChild>
            <a href="#top">{t("Footer.backToTop")}<ArrowUpIcon data-icon="inline-end" aria-hidden="true" /></a>
          </Button>
        </div>
      </footer>
    </>
  );
}

function PortfolioSection({ id, title, split = false, className, children }: {
  id: string;
  title: string;
  split?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const headingId = `${id}-title`;

  return (
    <section id={id} tabIndex={-1} aria-labelledby={headingId} className={className}>
      <div className="site-container">
        <Separator />
        <div className={cn("grid items-start gap-7 py-14 sm:py-16 lg:py-20", split && "lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-12 xl:gap-x-16")}>
          <SectionHeading id={headingId}>{title}</SectionHeading>
          {children}
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="text-[clamp(1.625rem,3vw,2.125rem)] leading-snug font-semibold tracking-tight text-balance rtl:leading-relaxed rtl:tracking-normal">
      {children}
    </h2>
  );
}

function FeatureImage({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return (
    <>
      <div className="feature-media">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
      <div className="feature-scrim" aria-hidden="true" />
    </>
  );
}

function ProjectFeature({ project, locale, t }: {
  project: Project;
  locale: Locale;
  t: Translate;
}) {
  const personal = project.group === "personal";
  const image = project.cover ?? project.img;
  const headingId = `project-${project.id}`;
  const name = project.name[locale];
  const sizes = personal ? "(min-width: 1264px) 670px, (min-width: 1024px) 52vw, 92vw" : "(min-width: 1264px) 1184px, 92vw";

  return (
    <article
      aria-labelledby={headingId}
      className="feature-panel project-feature"
      data-feature-layout={personal ? "vertical" : "wide"}
      data-project={project.id}
      data-has-image={Boolean(image) || undefined}
    >
      {image && <FeatureImage src={image} alt={project.cover ? "" : t("Work.preview", { name })} sizes={sizes} />}
      <div className="feature-copy">
        <div data-portfolio-reveal="project" className={cn("flex flex-col items-start gap-3", !personal && "md:max-w-[58%]")}>
          <div className="flex min-w-0 items-center gap-3">
            {project.logo && <Image src={project.logo} alt="" width={44} height={44} className="feature-logo size-11 shrink-0 object-contain p-1.5" />}
            <div className="flex min-w-0 flex-col items-start gap-1">
              <h4 id={headingId} className={cn("text-xl leading-snug font-semibold text-balance sm:text-2xl rtl:leading-relaxed", personal && !image && "sm:text-4xl lg:text-5xl")}>
                <bdi>{name}</bdi>
              </h4>
              {project.context && <p className="text-sm text-portrait">{t(`Work.context.${project.context}`)}</p>}
              {project.status && <Badge className="feature-state h-auto">{t(`Work.status.${project.status}`)}</Badge>}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <p className={featureProse}>{project.description[locale]}</p>
            {project.contribution && <p className={featureProse}>{project.contribution[locale]}</p>}
          </div>
          {project.plannedTechnologies ? (
            <div className="flex flex-col gap-1.5">
              <p id={`${headingId}-planned`} className="text-sm font-medium">{t("Work.plannedTechnologies")}</p>
              <TechnologyList technologies={project.plannedTechnologies} labelledBy={`${headingId}-planned`} className="feature-muted feature-technologies" />
            </div>
          ) : (
            <TechnologyList technologies={project.technologies} label={t("Work.builtWith")} className="feature-muted feature-technologies" />
          )}
          {(project.live || project.source) && (
            <div className="-my-1 flex flex-wrap items-center gap-x-5">
              <ProjectLinks project={project} name={name} t={t} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectLinks({ project, name, t }: {
  project: Project;
  name: string;
  t: Translate;
}) {
  return (
    <>
      {project.live && (
        <Button variant="link" className={`${textLink} feature-link`} asChild>
          <a href={project.live} target="_blank" rel="noopener noreferrer">
            {t("Work.live")}<ExternalLinkIcon data-icon="inline-end" aria-hidden="true" />
            <span className="sr-only"> – <bdi>{name}</bdi></span>
          </a>
        </Button>
      )}
      {project.source && (
        <Button variant="link" className={`${textLink} feature-link`} asChild>
          <a href={project.source} target="_blank" rel="noopener noreferrer">
            {t(project.status === "planning" ? "Work.projectSource" : "Work.source")}
            <span className="sr-only"> – <bdi>{name}</bdi></span>
          </a>
        </Button>
      )}
    </>
  );
}

function TechnologyList({ technologies, label, labelledBy, className = "text-muted-foreground" }: {
  technologies: string[];
  label?: string;
  labelledBy?: string;
  className?: string;
}) {
  return (
    <ul role="list" aria-label={label} aria-labelledby={labelledBy} className={`flex flex-wrap gap-x-2 text-sm leading-6 ${className}`}>
      {technologies.map((technology) => (
        <li key={technology} className="group/technology whitespace-nowrap">
          <bdi>{technology}</bdi><span aria-hidden="true" className="ms-2 group-last/technology:hidden">·</span>
        </li>
      ))}
    </ul>
  );
}

function DateRange({
  period,
  locale,
  precision,
  present,
  className = "text-muted-foreground",
}: {
  period: PortfolioPeriod;
  locale: Locale;
  precision: "year" | "month";
  present: string;
  className?: string;
}) {
  return (
    <p className={`text-sm ${className}`}>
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
