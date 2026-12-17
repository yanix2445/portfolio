import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { DOMAIN_LABEL, type Project } from "@/lib/projects";
import { fitTitle } from "@/lib/title-fit";
import { frenchSpacing } from "@/lib/typography";
import { cn } from "@/lib/utils";

import { StatusBadge } from "./status-badge";

// Trois encres d'affiche, attribuées dans l'ordre (accueil) : orange, crème, sombre (titre orange).
const INKS: readonly { frame: string; title?: string }[] = [
  { frame: "bg-primary text-primary-foreground" },
  { frame: "bg-foreground text-background" },
  { frame: "border border-border bg-card", title: "text-primary" },
];

// Encre neutre, pour une grille de nombreuses affiches : sombre, l'orange seulement au survol.
const PLAIN_INK = {
  frame: "border border-border bg-card",
  title:
    "transition-colors duration-200 group-hover/card:text-primary group-focus-visible/card:text-primary",
};

type PosterProps = {
  project: Project;
  /** Sans index, le catalogue utilise une affiche neutre. */
  index?: number;
  /** Niveau du titre : `h3` sous le titre d'une section, `h2` directement sous le titre de la page. */
  heading?: "h2" | "h3";
};

/** Aligne les badges et le contenu des affiches d'une même rangée. */
export const POSTER_SLOT = "row-span-2 grid grid-rows-subgrid gap-y-4 md:gap-y-6";

// Une affiche de projet. Le titre court est en grand ; le titre complet de la fiche est dans `data-title`.
export function Poster({ project, index, heading: Heading = "h3" }: PosterProps) {
  const plain = index === undefined;
  const ink = plain ? PLAIN_INK : INKS[index % INKS.length];

  return (
    <Link
      href={`/projets/${project.slug}`}
      className={cn(
        "group/card relative row-span-2 grid grid-rows-subgrid gap-y-4 md:gap-y-6 rounded-xl p-poster md:rounded-2xl",
        "motion-safe:max-md:active:scale-[0.98] motion-safe:max-md:duration-100 motion-safe:transition-transform motion-safe:md:duration-550 motion-safe:ease-poster motion-safe:md:hover:-translate-y-3 motion-safe:md:hover:-rotate-[1.2deg] motion-safe:md:focus-visible:-translate-y-3 motion-safe:md:focus-visible:-rotate-[1.2deg]",
        !plain && "max-md:gap-y-2 max-md:p-4",
        ink.frame,
      )}
      data-title={frenchSpacing(project.title)}
      data-domain={project.domain}
      data-poster
    >
      <div className="flex items-center justify-between self-start md:justify-end">
        <span className="type-label md:hidden">{DOMAIN_LABEL[project.domain]}</span>
        <StatusBadge status={project.status} />
      </div>
      <div className="@container flex flex-col justify-center md:min-h-40">
        <Heading
          className={cn(
            "type-poster flex items-center justify-between gap-2 pt-[0.14em] text-display-poster text-balance md:block md:text-center",
            ink.title,
          )}
          style={fitTitle(frenchSpacing(project.poster), "display-poster")}
        >
          {frenchSpacing(project.poster)}
          <ArrowUpRight aria-hidden className="size-6 shrink-0 md:hidden" />
        </Heading>
        <p className={cn("mt-[1.6vh] text-body-sm", plain ? "text-soft" : "max-md:mt-2 max-md:text-meta max-md:leading-snug")}>
          {frenchSpacing(project.summary)}
        </p>
      </div>
    </Link>
  );
}
