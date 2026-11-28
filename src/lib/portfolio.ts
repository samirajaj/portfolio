import portfolioData from "../../data.json";

import type { Locale } from "@/i18n/routing";

type Localized<T = string> = Record<Locale, T>;
type Period<Open extends string, Closed extends string> =
  | { start: string; end: null; status: Open }
  | { start: string; end: string; status: Closed };

type Experience = {
  id: string;
  company: Localized;
  role: Localized;
  period: Period<"current", "completed">;
  description: Localized;
  technologies: string[];
  media: {
    logo: string;
    image: string;
    alt: Localized;
  };
};

type Project = {
  id: string;
  group: "professional" | "personal";
  name: Localized;
  context: "freelance" | "team" | "institutional" | null;
  description: Localized;
  contribution?: Localized;
  technologies: string[];
  logo?: string;
  cover?: string;
  img: string | null;
  source: string | null;
  live: string | null;
} & (
  | { status: "planning"; plannedTechnologies: string[] }
  | { status: null; plannedTechnologies: null }
);

type Skill = {
  id: string;
  title: Localized;
  description: Localized;
  technologies: string[];
  academicTechnologies?: string[];
};

type Education = {
  id: string;
  institution: Localized;
  school: Localized | null;
  field: Localized;
  period: Period<"enrolled", "graduated">;
  img: string;
};

type Portfolio = {
  socials: { github: string; linkedin: string; email: string; telegram: string };
  profile: {
    name: Localized;
    role: Localized;
    location: Localized;
    description: Localized;
    bio: Localized<string[]>;
  };
  seo: Localized<{ title: string; description: string }>;
  coreTechnologies: string[];
  experience: Experience[];
  project: Project[];
  skills: Skill[];
  education: Education[];
};

// Imported JSON widens string literals, including the status and group values.
export const portfolio = portfolioData as Portfolio;

export type PortfolioPeriod = Experience["period"] | Education["period"];
export type DatePrecision = "year" | "month" | "day";

export function formatPortfolioDate(value: string, locale: Locale, precision: DatePrecision) {
  if (!/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(value)) {
    throw new RangeError(`Invalid portfolio date: ${value}`);
  }

  const [year, month, day] = value.split("-");
  const isoDate = `${year}-${month ?? "01"}-${day ?? "01"}`;
  const date = new Date(`${isoDate}T00:00:00Z`);

  if (Number.isNaN(date.getTime()) || !date.toISOString().startsWith(isoDate)) {
    throw new RangeError(`Invalid portfolio date: ${value}`);
  }

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: month && precision !== "year" ? "long" : undefined,
    day: day && precision === "day" ? "numeric" : undefined,
    calendar: "gregory",
    numberingSystem: "latn",
    timeZone: "UTC",
  }).format(date);
}
