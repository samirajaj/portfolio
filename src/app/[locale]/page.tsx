import type { Metadata } from "next";
import Image from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  BlocksIcon,
  CloudUploadIcon,
  DatabaseIcon,
  ExternalLinkIcon,
  GitPullRequestIcon,
  MapPinIcon,
  MessagesSquareIcon,
  PanelsTopLeftIcon,
  ServerIcon,
  type LucideIcon,
} from "lucide-react";

import { HeroPortrait } from "@/components/hero-portrait";
import { BrandIcon, contactIcons, TechnologyIcon } from "@/components/portfolio-icons";
import { PortfolioMotion } from "@/components/portfolio-motion";
import { ProjectCarousel } from "@/components/project-carousel";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Item, ItemActions, ItemContent, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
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
      image: `${siteUrl}${brandAssets.portrait}`,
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
        <section id="top" tabIndex={-1} aria-labelledby="hero-title" className="hero-section">
          <div className="site-container hero-layout">
            <div className="hero-copy flex min-w-0 flex-col items-start">
              <div className="flex min-w-0 flex-col gap-3">
                <p className="hero-role text-sm font-semibold text-brand sm:text-base">{profile.role[locale]}</p>
                <h1 id="hero-title" className="hero-title font-semibold">
                  {profile.name[locale]}
                </h1>
              </div>
              <p className={`${prose} hero-description`}>{profile.description[locale]}</p>
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPinIcon aria-hidden="true" size={15} />{profile.location[locale]}
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <Button size="lg" className="h-auto min-h-11 px-5 py-3" asChild>
                  <a href="#work">{t("Navigation.work")}<ArrowDownIcon data-icon="inline-end" aria-hidden="true" /></a>
                </Button>
                <Button variant="link" className={textLink} asChild>
                  <a href="#contact">{t("Navigation.contact")}</a>
                </Button>
              </div>
            </div>
            <HeroPortrait />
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
                        <Image src={media.logo} alt="" width={56} height={56} className="mt-1 size-12 shrink-0 object-contain sm:size-14" />
                        <div className="flex min-w-0 flex-col gap-1">
                          <h3 id={`experience-${id}`} className="text-xl leading-snug font-semibold text-balance sm:text-2xl rtl:leading-relaxed"><bdi>{company[locale]}</bdi></h3>
                          <p className="text-sm font-medium text-portrait">{role[locale]}</p>
                          <DateRange period={period} locale={locale} precision="month" present={t("Period.present")} className="feature-muted" />
                        </div>
                      </div>
                      <p className={featureProse}>{description[locale]}</p>
                      <TechnologyList technologies={technologies} label={t("Work.builtWith")} iconsOnly onDark />
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <PortfolioSection id="work" title={t("Navigation.work")} className="portfolio-work">
          <div className="flex min-w-0 flex-col gap-12 sm:gap-16">
            {(["professional", "personal"] as const).map((group) => (
              <div key={group}>
                <ProjectCarousel id={`work-${group}`} title={t(`Work.group.${group}`)} previous={t("Work.previous")} next={t("Work.next")}>
                  {portfolio.project.filter((project) => project.group === group).map((project) => (
                    <li key={project.id} className="min-w-0">
                      <ProjectFeature project={project} locale={locale} t={t} />
                    </li>
                  ))}
                </ProjectCarousel>
                {group === "personal" && (
                  <Button variant="link" className={`${textLink} mt-4`} asChild>
                    <a href={socials.github} target="_blank" rel="noopener noreferrer">
                      <BrandIcon file={contactIcons.github} size={16} inline />
                      {t("Work.more")}<ExternalLinkIcon data-icon="inline-end" aria-hidden="true" />
                    </a>
                  </Button>
                )}
              </div>
            ))}
          </div>
        </PortfolioSection>

        <PortfolioSection id="skills" title={t("Navigation.skills")} className="portfolio-skills">
          <ul role="list" className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-10">
            {portfolio.skills.map(({ id, title, technologies }) => {
              const Icon = skillIcons[id];

              return (
                <li key={id} data-portfolio-reveal="skill" className="flex min-w-0 flex-col items-start gap-3">
                  <div className="flex items-center gap-2.5">
                    {Icon && (
                      <span className="skill-icon grid size-8 shrink-0 place-items-center rounded-md bg-secondary text-brand">
                        <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    )}
                    <h3 className={entryTitle}>{title[locale]}</h3>
                  </div>
                  <TechnologyList technologies={technologies} label={t("Work.builtWith")} />
                </li>
              );
            })}
          </ul>
        </PortfolioSection>

        <section id="education" tabIndex={-1} aria-labelledby="education-title" className="portfolio-education">
          <div className="education-background" aria-hidden="true">
            <Image src="/images/education/higher-education-ministry.jpg" alt="" fill sizes="100vw" quality={90} className="object-cover" />
          </div>
          <div className="education-heading site-container">
            <SectionHeading id="education-title">{t("Navigation.education")}</SectionHeading>
          </div>
          <div className="education-credentials">
            <ul role="list" data-portfolio-reveal="timeline" className="education-list site-container grid sm:grid-cols-2">
              {portfolio.education.map(({ id, institution, school, field, period, img }) => (
                <li key={id} className="education-stop">
                  <article className="flex items-start gap-3 sm:gap-4">
                    <Image src={img} alt="" width={42} height={42} className="mt-1 size-10 shrink-0 object-contain" />
                    <div className="flex min-w-0 flex-col items-start gap-1">
                      <h3 className={entryTitle}>{institution[locale]}</h3>
                      <p className="text-base leading-6 text-muted-foreground">{field[locale]}</p>
                      {school && <p className="text-sm text-muted-foreground">{school[locale]}</p>}
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <DateRange period={period} locale={locale} precision="year" present={t("Period.present")} />
                        <Badge className="feature-state h-auto">{t(`Education.status.${period.status}`)}</Badge>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="portfolio-contact">
          <div className="site-container">
            <Separator />
            <div className="contact-layout grid items-start gap-7 py-14 md:grid-cols-[minmax(0,.94fr)_minmax(0,1.06fr)] md:gap-12 md:py-20 lg:gap-20">
              <div className="flex flex-col gap-3">
                <SectionHeading id="contact-title">{t("Contact.heading")}</SectionHeading>
                <p className={prose}>{t("Contact.invitation")}</p>
              </div>
              <ContactLinks t={t} />
            </div>
          </div>
        </section>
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
  const image = project.cover ?? project.img;
  const headingId = `project-${project.id}`;
  const name = project.name[locale];
  const imageSizes = "(min-width: 1264px) 578px, (min-width: 768px) 44vw, 92vw";

  return (
    <article
      aria-labelledby={headingId}
      className="project-feature"
      data-project={project.id}
    >
      {image && (
        <div className="project-cover">
          {project.id === "masarat" ? (
            <div className="project-screenshot">
              <Image src={image} alt={t("Work.masaratPreview")} width={1920} height={1200} sizes={imageSizes} quality={90} className="h-auto w-full" />
            </div>
          ) : (
            <Image src={image} alt={t("Work.preview", { name })} fill sizes={imageSizes} quality={90} className="object-cover" />
          )}
        </div>
      )}
      {!image && (
        <div className="project-cover project-cover-art" aria-hidden="true">
          <MessagesSquareIcon size={52} strokeWidth={1.2} />
        </div>
      )}
      <div className="border-b pt-4 pb-5">
        <div data-portfolio-reveal="project" className="flex min-w-0 flex-col items-start gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {project.logo && <Image src={project.logo} alt="" width={44} height={44} className="size-11 shrink-0 object-contain" />}
            <div className="flex min-w-0 flex-col items-start gap-1">
              <h4 id={headingId} className="text-xl leading-snug font-semibold text-balance sm:text-2xl rtl:leading-relaxed">
                <bdi>{name}</bdi>
              </h4>
              {project.context && <p className="text-sm text-brand">{t(`Work.context.${project.context}`)}</p>}
              {project.status && <Badge variant="secondary" className="h-auto">{t(`Work.status.${project.status}`)}</Badge>}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <p className={prose}>{project.description[locale]}</p>
            {project.contribution && <p className={prose}>{project.contribution[locale]}</p>}
          </div>
          <TechnologyList technologies={project.languages} label={t(project.status === "planning" ? "Work.plannedLanguages" : "Work.languages")} iconsOnly />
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
        <Button variant="link" className={textLink} asChild>
          <a href={project.live} target="_blank" rel="noopener noreferrer">
            {t("Work.live")}<ExternalLinkIcon data-icon="inline-end" aria-hidden="true" />
            <span className="sr-only"> – <bdi>{name}</bdi></span>
          </a>
        </Button>
      )}
      {project.source && (
        <Button variant="link" className={textLink} asChild>
          <a href={project.source} target="_blank" rel="noopener noreferrer">
            <BrandIcon file={contactIcons.github} size={16} inline />
            {t(project.status === "planning" ? "Work.projectSource" : "Work.source")}
            <span className="sr-only"> – <bdi>{name}</bdi></span>
          </a>
        </Button>
      )}
    </>
  );
}

function TechnologyList({ technologies, label, iconsOnly = false, onDark = false }: {
  technologies: string[];
  label: string;
  iconsOnly?: boolean;
  onDark?: boolean;
}) {
  return (
    <ul role="list" aria-label={label} className={cn("flex flex-wrap items-center", iconsOnly ? "technology-icons gap-3" : "gap-1.5 text-muted-foreground")}>
      {technologies.map((technology) => (
        <li key={technology}>
          {iconsOnly ? (
            <>
              <TechnologyIcon technology={technology} size={24} onDark={onDark} />
              <span className="sr-only">{technology}</span>
            </>
          ) : (
            <Badge variant="outline" className="technology-badge">
              <TechnologyIcon technology={technology} />
              <bdi>{technology}</bdi>
            </Badge>
          )}
        </li>
      ))}
    </ul>
  );
}

function ContactLinks({ t }: { t: Translate }) {
  const { socials } = portfolio;
  const links = [
    { key: "email", href: `mailto:${socials.email}`, account: socials.email },
    { key: "github", href: socials.github },
    { key: "linkedin", href: socials.linkedin },
    { key: "telegram", href: socials.telegram },
  ] as const;

  return (
    <ItemGroup aria-labelledby="contact-title" data-portfolio-reveal="links" className="contact-links divide-y gap-0 border-y">
      {links.map((link) => {
        const external = link.key !== "email";
        const account = external ? new URL(link.href).pathname.split("/").filter(Boolean).at(-1) : link.account;

        return (
          <div role="listitem" key={link.key} className="min-w-0">
            <Item asChild className="contact-link flex-nowrap rounded-none">
              <a href={link.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                <ItemMedia className="size-8"><BrandIcon file={contactIcons[link.key]} /></ItemMedia>
                <ItemContent className="gap-0.5">
                  <ItemTitle><bdi>{t(`Contact.${link.key}`)}</bdi></ItemTitle>
                  <p className="text-sm wrap-anywhere text-muted-foreground"><bdi dir="ltr">{link.key === "telegram" && "@"}{account}</bdi></p>
                </ItemContent>
                <ItemActions>
                  {external ? <ExternalLinkIcon size={16} aria-hidden="true" /> : <ArrowRightIcon size={16} className="rtl:rotate-180" aria-hidden="true" />}
                </ItemActions>
              </a>
            </Item>
          </div>
        );
      })}
    </ItemGroup>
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
