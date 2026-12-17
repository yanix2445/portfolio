import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { POSTER_SLOT, Poster } from "@/components/projects/poster";
import { Button } from "@/components/ui/button";
import { getProjects } from "@/lib/content";
import { pickFeatured } from "@/lib/projects";

// Les 3 projets à la une, et l'accès au catalogue avec le nombre total de projets.
// Les affiches arrivent inclinées : la section coupe ce qui dépasse en largeur.
export async function BillSection() {
  const projects = await getProjects();
  const featured = pickFeatured(projects);

  return (
    <section
      aria-labelledby="bill-title"
      className="overflow-x-clip border-t border-border px-gutter py-10 roomy:pt-[17vh] roomy:pb-[15vh]"
      data-reveal-group
    >
      <div className="mb-5 flex items-center justify-between gap-3 roomy:mb-[6vh] roomy:items-end roomy:gap-[4vw]">
        <div>
          <p className="type-label mb-[1.6vh] text-primary compact:hidden">Projets</p>
          <h2 id="bill-title" className="type-poster text-display-lg roomy:pt-[0.16em]" data-reveal="title">
            <span className="roomy:hidden">Projets</span>
            <span className="compact:hidden">En tournage</span>
          </h2>
        </div>
        <Button
          asChild
          variant="outline"
          size="label"
          className="compact:border-transparent compact:px-0 compact:font-sans compact:text-meta compact:tracking-normal compact:normal-case compact:hover:bg-transparent compact:hover:text-primary"
        >
          <Link href="/projets" data-all-projects>
            <span className="compact:hidden">Tous les projets ({projects.length}) →</span>
            <span className="roomy:hidden">Tout voir<span className="sr-only"> dans les projets</span></span>
            <ArrowUpRight aria-hidden className="roomy:hidden" />
          </Link>
        </Button>
      </div>
      <ul className="grid gap-3 md:grid-cols-3 md:gap-[1.6vw]">
        {featured.map((project, index) => (
          <li key={project.slug} className={POSTER_SLOT} data-reveal="poster">
            <Poster project={project} index={index} />
          </li>
        ))}
      </ul>
    </section>
  );
}
