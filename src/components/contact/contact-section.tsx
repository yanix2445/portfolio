import Link from "next/link";

import { BookCallLink } from "@/components/contact/book-call-link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Même invitation sur téléphone. Sur grand écran, la veille renvoie aux projets.
export function ContactSection({ page }: { page: "projets" | "veille" }) {
  const veille = page === "veille";
  const titleId = veille ? "veille-next-title" : "catalog-next-title";

  return (
    <section
      aria-labelledby={titleId}
      className="border-t border-border px-gutter py-10 max-md:text-center md:flex md:items-end md:justify-between md:gap-[4vw] md:py-[10vh]"
    >
      <div>
        <h2 id={titleId} className="type-poster pt-[0.1em] text-display-sm text-balance max-md:text-display-lg">
          <span className={veille ? "md:hidden" : undefined}>
            Parlons de <span className="max-md:block max-md:pt-[0.2em] max-md:text-primary">votre équipe.</span>
          </span>
          {veille && <span className="max-md:hidden">Ce que je lis, je l&apos;essaie.</span>}
        </h2>
        <p className="mt-4 max-w-[46ch] text-body text-soft max-md:mx-auto max-md:text-balance md:mt-[2vh]">
          <span className="md:hidden">
            Deux ans d’alternance dès septembre 2027, trois jours par semaine en entreprise.
          </span>
          <span className="max-md:hidden">
            {veille
              ? "Dans mes labs et mes projets, chaque fiche raconte l'installation, les pannes rencontrées et le résultat."
              : "Ces environnements, je veux les gérer chez vous : deux ans d'alternance, 3 jours par semaine en entreprise, à partir de septembre 2027."}
          </span>
        </p>
      </div>
      <div className="mt-6 flex flex-wrap gap-2.5 md:mt-0 md:shrink-0 md:gap-[1vw]">
        <Button asChild size="xl" className={cn("max-md:basis-full", veille && "md:hidden")}>
          <Link href="/contact?motif=alternance">Proposer une alternance</Link>
        </Button>
        {veille && (
          <Button asChild size="xl" className="max-md:hidden">
            <Link href="/projets">Voir les projets</Link>
          </Button>
        )}
        <Button asChild variant="outline" size="xl" className="max-md:basis-full">
          <BookCallLink />
        </Button>
      </div>
    </section>
  );
}
