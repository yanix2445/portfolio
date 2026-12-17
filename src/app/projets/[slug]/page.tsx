import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import {
  EntryPageFallback,
  entryMetadata,
  entryStaticParams,
} from "@/components/content/entry-route";
import { StatusBadge } from "@/components/projects/status-badge";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { getEntry } from "@/lib/content";
import { toProject } from "@/lib/projects";
import { entryGraph } from "@/lib/structured-data";
import { fitTitle } from "@/lib/title-fit";
import { frenchSpacing } from "@/lib/typography";

// Un slug absent de generateStaticParams est rendu en entier avant la réponse :
// notFound() renvoie alors un vrai statut 404 au lieu d'un shell en 200.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return entryStaticParams("projets");
}

export async function generateMetadata({ params }: PageProps<"/projets/[slug]">) {
  const { slug } = await params;
  return entryMetadata("projets", slug);
}

async function ProjectSummary({ params }: Pick<PageProps<"/projets/[slug]">, "params">) {
  const { slug } = await params;
  const entry = await getEntry("projets", slug);
  if (!entry) notFound();

  const project = toProject(entry);
  const title = frenchSpacing(project.title);

  return (
    <article aria-labelledby="project-title" className="@container px-gutter pt-8 pb-20 md:pt-[6vh] md:pb-[12vh]">
      <JsonLd data={entryGraph("projets", slug, entry.metadata)} />
      <Button asChild variant="outline" size="label">
        <Link href="/projets">← Tous les projets</Link>
      </Button>
      <h1
        id="project-title"
        className="mt-10 type-poster pt-[0.1em] text-display-title text-balance md:mt-[8vh]"
        style={fitTitle(title, "display-title")}
      >
        {title}
      </h1>
      <p className="mt-5 max-w-[48ch] text-subtitle text-pretty md:mt-8">
        {frenchSpacing(project.summary)}
      </p>
      <div className="mt-6 md:mt-8">
        <StatusBadge status={project.status} />
      </div>
    </article>
  );
}

// `params` se lit sous <Suspense>, même prérendu : l'App Shell commun à tous les slugs
// (prefetch partiel) ne peut pas le contenir, et la navigation reste instantanée.
export default function ProjetPage({ params }: PageProps<"/projets/[slug]">) {
  return (
    <Suspense fallback={<EntryPageFallback />}>
      <ProjectSummary params={params} />
    </Suspense>
  );
}
