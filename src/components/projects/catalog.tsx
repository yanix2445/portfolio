"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

import { EASE_ENTER, MOTION_OK, gsap, useGSAP } from "@/components/animations/gsap";
import { MobileCatalog } from "@/components/projects/mobile-catalog";
import { POSTER_SLOT, Poster } from "@/components/projects/poster";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  CONTEXT_LABEL,
  DOMAIN_LABEL,
  STATUS_LABEL,
  STATUS_MEANING,
  presentContexts,
  presentDomains,
  presentStatuses,
  type Project,
  type ProjectContext,
  type ProjectDomain,
} from "@/lib/projects";

import { ALL, matches, NO_FILTER, type Filters } from "./filters";
import { MobileFilters } from "./mobile-filters";

// Les filtres sont gardés dans l'adresse (`?cadre=formation&domaine=reseau`) : une sélection se
// partage par lien. La page reste prérendue : l'adresse est lue après l'hydratation.
const PARAM = { context: "cadre", domain: "domaine" } as const;

function readFilters(contexts: readonly string[], domains: readonly string[]): Filters {
  const params = new URLSearchParams(window.location.search);
  const context = params.get(PARAM.context) ?? "";
  const domain = params.get(PARAM.domain) ?? "";
  return {
    context: contexts.includes(context) ? (context as ProjectContext) : ALL,
    domain: domains.includes(domain) ? (domain as ProjectDomain) : ALL,
  };
}

function writeFilters(filters: Filters) {
  const url = new URL(window.location.href);
  for (const key of ["context", "domain"] as const) {
    if (filters[key] === ALL) url.searchParams.delete(PARAM[key]);
    else url.searchParams.set(PARAM[key], filters[key]);
  }
  window.history.replaceState(window.history.state, "", url);
}

// Un groupe de filtres à choix unique, précédé de son nom (deux « Tous » côte à côte seraient
// ambigus). Il n'apparaît que s'il départage au moins deux valeurs.
function FilterGroup<Value extends string>({
  name,
  label,
  value,
  options,
  onChange,
}: {
  name: string;
  label: string;
  value: Value | typeof ALL;
  options: { value: Value; label: string }[];
  onChange: (value: Value | typeof ALL) => void;
}) {
  if (options.length < 2) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span aria-hidden className="type-label text-muted-foreground">
        {name}
      </span>
      <ToggleGroup
        type="single"
        variant="outline"
        size="label"
        aria-label={label}
        className="flex-wrap"
        value={value}
        // Un filtre reste toujours actif : recliquer sur le filtre courant ne le retire pas.
        onValueChange={(next) => next && onChange(next as Value | typeof ALL)}
      >
        <ToggleGroupItem value={ALL}>Tous</ToggleGroupItem>
        {options.map((option) => (
          <ToggleGroupItem key={option.value} value={option.value}>
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

// Liste filtrable des projets, par cadre (entreprise, formation, personnel) et par domaine.
// Les filtres se combinent. Le rendu serveur liste tout : sans JavaScript, rien n'est masqué.
export function Catalog({ projects, children }: {
  projects: readonly Project[];
  children: ReactNode;
}) {
  const [filters, setFilters] = useState<Filters>(NO_FILTER);
  const grid = useRef<HTMLDivElement>(null);
  const contexts = presentContexts(projects);
  const domains = presentDomains(projects);
  const canFilter = contexts.length > 1 || domains.length > 1;
  const filtered = filters.domain !== ALL || filters.context !== ALL;
  const statuses = presentStatuses(projects).filter((status) => status !== "in-progress");
  const visible = projects.filter((project) => matches(project, filters));

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- l'adresse n'existe qu'au navigateur
    setFilters(readFilters(presentContexts(projects), presentDomains(projects)));
  }, [projects]);

  function update(next: Partial<Filters>) {
    const merged = { ...filters, ...next };
    setFilters(merged);
    writeFilters(merged);
    // Rétablir l'espacement initial et le titre complet au-dessus des résultats.
    if (window.matchMedia("(width < 48rem)").matches) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  // Sur téléphone, la liste reste immobile et les filtres répondent dès l'appui.
  useGSAP(
    () => {
      gsap.matchMedia().add(`(min-width: 48rem) and ${MOTION_OK}`, () => {
        gsap.from("[data-poster]", {
          y: 24,
          opacity: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: EASE_ENTER,
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: grid, dependencies: [filters.context, filters.domain], revertOnUpdate: true },
  );

  return (
    <>
      <div className="catalog-toolbar max-md:z-10 max-md:-mx-gutter max-md:flex max-md:flex-wrap max-md:items-center max-md:justify-between max-md:gap-2 max-md:bg-background max-md:px-gutter max-md:pt-2 max-md:pb-3 md:contents">
        <div className="catalog-heading max-md:flex max-md:items-center max-md:gap-2.5 max-md:[&>header>p]:sr-only md:contents">
          {children}
          <span
            aria-hidden
            className="grid h-6.5 min-w-6.5 place-items-center rounded-full bg-primary/12 px-2 text-sm font-semibold text-primary tabular-nums md:hidden"
          >
            {visible.length}
          </span>
        </div>
        <div className="max-md:contents md:mt-[7vh] md:mb-[4vh] md:flex md:flex-wrap md:items-center md:justify-between md:gap-x-8 md:gap-y-4 md:border-t md:border-border md:pt-[2.4vh]">
          {canFilter && (
            <MobileFilters
              projects={projects}
              filters={filters}
              domains={domains}
              contexts={contexts}
              onApply={update}
            />
          )}
          <div className="hidden flex-wrap gap-x-6 gap-y-3 md:flex">
            <FilterGroup
              name="Cadre"
              label="Filtrer par cadre"
              value={filters.context}
              options={contexts.map((context) => ({ value: context, label: CONTEXT_LABEL[context] }))}
              onChange={(context) => update({ context })}
            />
            <FilterGroup
              name="Domaine"
              label="Filtrer par domaine"
              value={filters.domain}
              options={domains.map((domain) => ({ value: domain, label: DOMAIN_LABEL[domain] }))}
              onChange={(domain) => update({ domain })}
            />
          </div>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 type-label text-muted-foreground max-md:contents">
            {/* Les statuts empruntent au cinéma : leur sens, en clair, une fois pour toutes. */}
            {statuses.length > 0 ? (
              <dl className="flex flex-wrap gap-x-5 gap-y-2 max-md:hidden" aria-label="Statuts">
                {statuses.map((status) => (
                  <div key={status} className="flex gap-[0.6em]">
                    <dt className="text-foreground">{STATUS_LABEL[status]}</dt>
                    <dd>{STATUS_MEANING[status]}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <p aria-live="polite" data-catalog-count className="max-md:sr-only">
              {visible.length === 0
                ? "Aucun projet"
                : `${visible.length} ${visible.length > 1 ? "projets" : "projet"}`}
            </p>
          </div>
        </div>
      </div>
      <div ref={grid} className="max-md:pt-2">
        {visible.length > 0 ? (
          <>
            <MobileCatalog projects={visible} filtered={filtered} />
            <ul className="hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 lg:gap-[1.6vw] min-[110rem]:grid-cols-4">
              {visible.map((project) => (
                <li key={project.slug} className={POSTER_SLOT}>
                  <Poster project={project} heading="h2" />
                </li>
              ))}
            </ul>
          </>
        ) : (
          // Deux filtres combinés peuvent ne rien laisser : on le dit, et on propose d'en sortir.
          <div className="flex flex-col items-start gap-5 border-b border-border py-8 md:border-t md:py-[8vh]">
            <p className="text-lead text-soft">Aucun projet ne correspond à ces deux filtres.</p>
            <Button variant="outline" size="label" onClick={() => update(NO_FILTER)}>
              Voir tous les projets
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
