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
import { ThemeToggle } from "@/components/theme-toggle";
import { Link } from "@/i18n/navigation";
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
      <a className="skip-link" href="#main-content">{t("Navigation.skip")}</a>
      <header className="site-header" id="top">
        <div className="site-container header-inner">
          <a className="brand-link" href="#top" aria-label={portfolio.profile.name[locale]}>
            <Image src={brandAssets.wordmark} alt="" width={183} height={48} className="header-logo theme-logo-light" priority />
            <Image src={brandAssets.wordmarkDark} alt="" width={183} height={48} className="header-logo theme-logo-dark" priority />
          </a>
          <nav className="main-nav" aria-label={t("Navigation.primary")}>
            <a href="#work">{t("Navigation.work")}</a>
            <a href="#services">{t("Navigation.services")}</a>
            <a href="#experience">{t("Navigation.experience")}</a>
            <a href="#about">{t("Navigation.about")}</a>
          </nav>
          <div className="header-actions">
            <Button variant="ghost" className="min-h-11" asChild>
              <Link href="/" locale={oppositeLocale} lang={oppositeLocale} aria-label={t("Navigation.switchLanguageLabel")}>
                <LanguagesIcon data-icon="inline-start" aria-hidden="true" />
                {t("Navigation.switchLanguage")}
              </Link>
            </Button>
            <ThemeToggle />
            <Button className="header-contact min-h-11 px-5" asChild>
              <a href="#contact">{t("Navigation.contact")}</a>
            </Button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="site-container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">{t("Hero.eyebrow")}</p>
              <p className="hero-intro">{t("Hero.intro", { name: portfolio.profile.name[locale] })}</p>
              <h1 id="hero-title">
                <span className="sr-only">{portfolio.profile.name[locale]} — </span>
                {portfolio.profile.headline[locale]}
              </h1>
              <p className="hero-description">{portfolio.profile.description[locale]}</p>
              <div className="hero-actions">
                <Button size="lg" className="min-h-12 px-6" asChild>
                  <a href="#work">{t("Hero.viewWork")}<ArrowDownIcon data-icon="inline-end" aria-hidden="true" /></a>
                </Button>
                <Button variant="outline" size="lg" className="min-h-12 px-6" asChild>
                  <a href="#contact">{t("Hero.contact")}<MailIcon data-icon="inline-end" aria-hidden="true" /></a>
                </Button>
              </div>
              <p className="availability"><CheckCircle2Icon aria-hidden="true" />{portfolio.profile.availability[locale]}</p>
            </div>
            <figure className="hero-figure">
              <div className="portrait-surface">
                <Image src={brandAssets.portrait} alt={t("Hero.portraitAlt")} width={512} height={512} className="portrait-image" priority />
              </div>
              <figcaption><span>{portfolio.profile.name[locale]}</span><span>{t("Hero.caption")}</span></figcaption>
            </figure>
          </div>
          <div className="site-container">
            <Separator />
            <ul className="trust-row" aria-label={t("Trust.label")}>
              <li><LanguagesIcon aria-hidden="true" />{t("Trust.bilingual")}</li>
              <li><SmartphoneIcon aria-hidden="true" />{t("Trust.responsive")}</li>
              <li><CheckCircle2Icon aria-hidden="true" />{t("Trust.complete")}</li>
            </ul>
          </div>
        </section>

        <section id="work" className="section-block" aria-labelledby="work-title">
          <div className="site-container">
            <SectionHeading eyebrow={t("Work.eyebrow")} title={t("Work.title")} description={t("Work.description")} id="work-title" />
            <div className="project-grid">
              {projects.map((project, index) => (
                <article key={project.name} aria-labelledby={`project-${index}`} className="min-w-0">
                  <Card className="h-full gap-6 pt-0">
                    <div className="project-image-wrap">
                      <Image src={project.img} alt={t("Work.preview", { name: project.name })} fill sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) 46vw, 550px" className="project-image" />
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
            <div className="section-end">
              <Button variant="ghost" className="min-h-11" asChild>
                <a href={portfolio.github} target="_blank" rel="noopener noreferrer">
                  <CodeXmlIcon data-icon="inline-start" aria-hidden="true" />{t("Work.more")}
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section id="services" className="section-block section-muted" aria-labelledby="services-title">
          <div className="site-container">
            <SectionHeading eyebrow={t("Services.eyebrow")} title={t("Services.title")} description={t("Services.description")} id="services-title" />
            <div className="service-grid">
              {services.map(({ id, icon: Icon }) => (
                <Card key={id} className="gap-5 py-7">
                  <CardHeader className="gap-5 px-7">
                    <span className="service-icon"><Icon aria-hidden="true" /></span>
                    <CardTitle><h3>{t(`Services.items.${id}.title`)}</h3></CardTitle>
                  </CardHeader>
                  <CardContent className="px-7">
                    <p className="body-copy">{t(`Services.items.${id}.description`)}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="service-note">{t("Services.note")}</p>
          </div>
        </section>

        <section className="section-block" aria-labelledby="process-title">
          <div className="site-container">
            <SectionHeading eyebrow={t("Process.eyebrow")} title={t("Process.title")} description={t("Process.description")} id="process-title" />
            <ol className="process-grid">
              {steps.map((step, index) => (
                <li key={step}>
                  <span className="step-number" aria-hidden="true">{format.number(index + 1, { minimumIntegerDigits: 2 })}</span>
                  <h3>{t(`Process.items.${step}.title`)}</h3>
                  <p className="body-copy">{t(`Process.items.${step}.description`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="experience" className="section-block section-muted" aria-labelledby="experience-title">
          <div className="site-container split-section">
            <SectionHeading eyebrow={t("Experience.eyebrow")} title={t("Experience.title")} description={t("Experience.description")} id="experience-title" />
            <div className="timeline-list">
              {portfolio.experience.map((experience, index) => (
                <article key={experience.period.start} className="timeline-item">
                  <div className="organization-mark">
                    <Image src={experience.img} alt="" width={56} height={56} className="organization-logo" />
                  </div>
                  <div className="timeline-content">
                    <p className="timeline-period">{formatPeriod(experience.period.start, experience.period.end)}</p>
                    <h3>{localize(experience.role, locale)}</h3>
                    <p className="timeline-meta">
                      {experience.company && <><bdi>{localize(experience.company, locale)}</bdi><span aria-hidden="true"> · </span></>}
                      {localize(experience.type, locale)}
                    </p>
                    <p className="body-copy">{localize(experience.description, locale)}</p>
                  </div>
                  {index < portfolio.experience.length - 1 && <Separator className="col-span-2 my-6" />}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section-block" aria-labelledby="about-title">
          <div className="site-container">
            <div className="about-grid">
              <div>
                <SectionHeading eyebrow={t("About.eyebrow")} title={t("About.title")} description={portfolio.profile.bio[locale]} id="about-title" />
                <Button variant="outline" className="mt-6 min-h-11 px-5" asChild>
                  <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer">
                    <ContactIcon data-icon="inline-start" aria-hidden="true" />{t("About.linkedin")}
                  </a>
                </Button>
              </div>
              <div className="education-list">
                <h3 className="subheading">{t("Education.title")}</h3>
                {portfolio.education.map((education) => (
                  <article key={education.institution.en} className="education-item">
                    <Image src={education.img} alt="" width={48} height={48} className="education-logo" />
                    <div>
                      <h4>{localize(education.institution, locale)}</h4>
                      <p>{localize(education.degree, locale)} · {localize(education.field, locale)}</p>
                      {education.school && <p>{localize(education.school, locale)}</p>}
                      <p className="education-period">
                        {formatMonth(education.period.start)} — {t("Education.expected")}: {formatMonth(education.period.end)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <Separator className="my-10" />
            <div className="technology-row">
              <div><h3 className="subheading">{t("About.technologyTitle")}</h3><p className="body-copy">{t("About.technologyDescription")}</p></div>
              <ul className="badge-row" aria-label={t("Work.builtWith")}>
                {portfolio.coreTechnologies.map((technology) => <li key={technology}><Badge variant="secondary"><bdi>{technology}</bdi></Badge></li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <div className="site-container contact-inner">
            <div>
              <p className="eyebrow">{t("Contact.eyebrow")}</p>
              <h2 id="contact-title">{t("Contact.title")}</h2>
              <p className="body-copy">{t("Contact.description")}</p>
            </div>
            <div className="contact-details">
              <Button size="lg" className="min-h-12 px-6" asChild>
                <a href={`mailto:${portfolio.email}`}><MailIcon data-icon="inline-start" aria-hidden="true" />{t("Contact.email")}</a>
              </Button>
              <a className="email-link" dir="ltr" href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
              <p className="contact-note">{t("Contact.note")}</p>
              <div className="contact-actions">
                <Button variant="ghost" className="min-h-11" asChild><a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer">{t("Contact.linkedin")}</a></Button>
                <Button variant="ghost" className="min-h-11" asChild><a href={portfolio.telegram} target="_blank" rel="noopener noreferrer"><SendIcon data-icon="inline-start" aria-hidden="true" />{t("Contact.telegram")}</a></Button>
                <Button variant="ghost" className="min-h-11" asChild><a href={portfolio.github} target="_blank" rel="noopener noreferrer">{t("Contact.github")}</a></Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-container footer-inner">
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
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="body-copy">{description}</p>}
    </div>
  );
}
