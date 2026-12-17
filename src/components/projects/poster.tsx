import Link from "next/link";

import type { Project } from "@/lib/projects";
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
  index: number;
  /** Niveau du titre : `h3` sous le titre d'une section, `h2` directement sous le titre de la page. */
  heading?: "h2" | "h3";
  /** Affiche sans couleur de statut (catalogue) : trop de couleurs à la fois dans une grande grille. */
  plain?: boolean;
};

/** Aligne les badges et le contenu des affiches d'une même rangée. */
export const POSTER_SLOT = "row-span-2 grid grid-rows-subgrid gap-y-6";

// Une affiche de projet. Le titre court est en grand ; le titre complet de la fiche est dans `data-title`.
export function Poster({ project, index, heading: Heading = "h3", plain = false }: PosterProps) {
  const ink = plain ? PLAIN_INK : INKS[index % INKS.length];

  return (
    <Link
      href={`/projets/${project.slug}`}
      className={cn(
        "group/card relative row-span-2 grid grid-rows-subgrid gap-y-6 rounded-xl p-poster md:rounded-2xl",
        "motion-safe:transition-transform motion-safe:duration-550 motion-safe:ease-poster motion-safe:hover:-translate-y-3 motion-safe:hover:-rotate-[1.2deg] motion-safe:focus-visible:-translate-y-3 motion-safe:focus-visible:-rotate-[1.2deg]",
        ink.frame,
      )}
      data-title={frenchSpacing(project.title)}
      data-domain={project.domain}
      data-poster
    >
      <div className="flex justify-end self-start">
        <StatusBadge status={project.status} />
      </div>
      <div className="@container flex min-h-40 flex-col justify-center">
        <Heading
          className={cn(
            "type-poster pt-[0.14em] text-center text-display-poster text-balance",
            ink.title,
          )}
          style={fitTitle(frenchSpacing(project.poster), "display-poster")}
        >
          {frenchSpacing(project.poster)}
        </Heading>
        <p className={cn("mt-[1.6vh] text-body-sm", plain && "text-soft")}>
          {frenchSpacing(project.summary)}
        </p>
      </div>
    </Link>
  );
}
