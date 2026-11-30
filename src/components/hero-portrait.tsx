import { ClipboardListIcon, CloudUploadIcon, CodeXmlIcon, FlaskConicalIcon, PencilRulerIcon, WrenchIcon } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { brandAssets } from "@/lib/assets";

const stages = [
  { key: "plan", Icon: ClipboardListIcon },
  { key: "design", Icon: PencilRulerIcon },
  { key: "develop", Icon: CodeXmlIcon },
  { key: "test", Icon: FlaskConicalIcon },
  { key: "deploy", Icon: CloudUploadIcon },
  { key: "maintain", Icon: WrenchIcon },
] as const;

export async function HeroPortrait() {
  const t = await getTranslations("Hero");

  return (
    <figure className="hero-figure">
      <div className="hero-visual">
        <Image
          src={brandAssets.portrait}
          alt={t("portraitAlt")}
          width={900}
          height={1200}
          sizes="(min-width: 1100px) 384px, (min-width: 768px) 36vw, (min-width: 528px) 320px, 69vw"
          className="hero-portrait"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <ol role="list" className="hero-stages" aria-label={t("lifecycle")}>
        {stages.map(({ key, Icon }) => (
          <li key={key} className="hero-stage">
            <Icon aria-hidden="true" size={17} strokeWidth={1.65} />
            <span className="hero-stage-node" aria-hidden="true" />
            <span className="sr-only">{t(`stages.${key}`)}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
