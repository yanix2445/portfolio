import type { Metadata } from "next";
import Link from "next/link";

import { BookCallLink } from "@/components/contact/book-call-link";
import { PageHeader } from "@/components/layout/page-header";
import { Catalog } from "@/components/projects/catalog";
import { Button } from "@/components/ui/button";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projets systèmes et réseaux",
  description:
    "Mes projets en cours : un lab Active Directory sous Windows Server 2025, un homelab Proxmox et Docker, et une app macOS.",
  alternates: { canonical: "/projets" },
};

export default async function ProjetsPage() {
  const projects = await getProjects();

  return (
    <>
      <section
        aria-labelledby="catalog-title"
        className="px-gutter pt-3 pb-8 md:pt-[12vh] md:pb-[14vh]"
      >
        <Catalog projects={projects}>
          <PageHeader
            id="catalog-title"
            title={
              <>
                <span className="max-md:sr-only">Tous les projets</span>
                <span aria-hidden className="md:hidden">Projets</span>
              </>
            }
          >
            Mes projets en entreprise, en formation et chez moi.
          </PageHeader>
        </Catalog>
      </section>

      {/* Fin de page : la même action principale que l'accueil. */}
      <section
        aria-labelledby="catalog-next-title"
        className="border-t border-border px-gutter py-10 max-md:text-center md:flex md:items-end md:justify-between md:gap-[4vw] md:py-[10vh]"
      >
        <div>
          <h2 id="catalog-next-title" className="type-poster pt-[0.1em] text-display-sm text-balance max-md:text-display-lg">
            Parlons de <span className="max-md:block max-md:pt-[0.2em] max-md:text-primary">votre équipe.</span>
          </h2>
          <p className="mt-4 max-w-[46ch] text-body text-soft max-md:mx-auto max-md:text-balance md:mt-[2vh]">
            <span className="md:hidden">
              Deux ans d’alternance dès septembre 2027, trois jours par semaine en entreprise.
            </span>
            <span className="max-md:hidden">
              Ces environnements, je veux les gérer chez vous : deux ans d&apos;alternance, 3 jours
              par semaine en entreprise, à partir de septembre 2027.
            </span>
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2.5 md:mt-0 md:shrink-0 md:gap-[1vw]">
          <Button asChild size="xl" className="max-md:basis-full">
            <Link href="/contact?motif=alternance">Proposer une alternance</Link>
          </Button>
          <Button asChild variant="outline" size="xl" className="max-md:basis-full">
            <BookCallLink />
          </Button>
        </div>
      </section>
    </>
  );
}
