import { BlocksIcon, BoxesIcon, BracesIcon, DatabaseIcon, TerminalIcon, type LucideIcon } from "lucide-react";
import Image from "next/image";

export const contactIcons = {
  email: "gmail.svg",
  github: "github.svg",
  linkedin: "linkedin.svg",
  telegram: "telegram.svg",
} as const;

const technologyIcons: Partial<Record<string, string | LucideIcon>> = {
  React: "react.svg",
  "Next.js": "nextjs.svg",
  TypeScript: "typescript.svg",
  JavaScript: "javascript.svg",
  HTML: "html5.svg",
  CSS: "css.svg",
  "Tailwind CSS": "tailwindcss.svg",
  "C#": "csharp.svg",
  ".NET": "dotnetcore.svg",
  "ASP.NET Core MVC": "dotnetcore.svg",
  Python: "python.svg",
  Django: "django.svg",
  "REST APIs": BracesIcon,
  NestJS: "nestjs.svg",
  SQL: DatabaseIcon,
  "SQL Server": "microsoftsqlserver.svg",
  MongoDB: "mongodb.svg",
  SQLite: "sqlite.svg",
  "EF Core": "dotnetcore.svg",
  "ADO.NET": "dotnetcore.svg",
  "Oracle Database": "oracle.svg",
  PostgreSQL: "postgresql.svg",
  "Clean Architecture": BoxesIcon,
  "modular architecture": BlocksIcon,
  Git: "git.svg",
  GitHub: contactIcons.github,
  Vitest: "vitest.svg",
  "React Testing Library": "testing-library.png",
  xUnit: "xunit.png",
  Docker: "docker.svg",
  Linux: "linux.png",
  "Windows Server": "windows11.svg",
  Nginx: "nginx.svg",
  SSH: TerminalIcon,
};

export function BrandIcon({ file, size = 24, inline }: { file: string; size?: number; inline?: boolean }) {
  return (
    <Image
      src={`/images/icons/${file}`}
      alt=""
      width={size}
      height={size}
      className="brand-icon"
      data-icon={inline ? "inline-start" : undefined}
      unoptimized
    />
  );
}

export function TechnologyIcon({ technology, size = 16, onDark = false }: {
  technology: string;
  size?: number;
  onDark?: boolean;
}) {
  const Icon = technology === "Docker" && onDark ? "docker-on-dark.svg" : technologyIcons[technology];

  if (typeof Icon === "string") {
    return <BrandIcon file={Icon} size={size} />;
  }

  return Icon ? <Icon size={size} strokeWidth={1.8} aria-hidden="true" /> : null;
}
