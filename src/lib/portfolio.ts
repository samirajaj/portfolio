import portfolioData from "../../data.json";

import type { Locale } from "@/i18n/routing";

type LocalizedText = Record<Locale, string>;

export const portfolio = portfolioData;

export function localize(value: LocalizedText, locale: Locale) {
  return value[locale];
}

export function projectTechnologies(project: (typeof portfolio.project)[number]) {
  return [
    ...project.stack.languages,
    ...project.stack.frameworks,
    ...(project.stack.packages ?? []),
  ];
}
