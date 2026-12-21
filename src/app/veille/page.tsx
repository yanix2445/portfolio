import type { Metadata } from "next";

import { ContactSection } from "@/components/contact/contact-section";
import { EntryList } from "@/components/content/entry-list";
import { VeilleIntro } from "@/components/content/veille-intro";
import { getEntries, getOutline } from "@/lib/content";
import { VEILLE } from "@/lib/veille";

export const metadata: Metadata = {
  title: "Veille technologique : l'IA et l'admin réseau",
  description:
    "Veille technologique BTS SIO SISR : l'IA, assistante de l'administrateur systèmes et réseaux, pour administrer, développer, automatiser et dépanner.",
  alternates: { canonical: "/veille" },
};

export default async function VeillePage() {
  const entries = await getEntries("veille");
  // Le temps de lecture de chaque article, lu dans sa source.
  const withMinutes = await Promise.all(
    entries.map(async (entry) => ({
      ...entry,
      minutes: (await getOutline("veille", entry.slug)).minutes,
    })),
  );

  return (
    <>
      <section
        aria-labelledby="veille-title"
        className="group/veille px-gutter pt-8 md:pt-[12vh] md:pb-[14vh]"
      >
        <VeilleIntro />

        {/* Le journal des fiches, à part de la présentation : le travail de chaque semaine. */}
        <section
          id="veille-articles"
          aria-labelledby="fiches-title"
          className="max-md:group-has-[#veille-view-method:checked]/veille:hidden md:mt-[12vh] md:border-t md:border-border md:pt-[6vh]"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 max-md:sr-only">
            <h2 id="fiches-title" className="type-poster pt-[0.1em] text-display-sm">
              Fiches publiées
            </h2>
            <p className="type-label text-muted-foreground" data-fiches-count>
              {withMinutes.length === 0
                ? "Aucune fiche publiée"
                : `${withMinutes.length} ${withMinutes.length > 1 ? "fiches publiées" : "fiche publiée"}`}
            </p>
          </div>
          <p className="mt-[2vh] hidden max-w-[60ch] text-body text-soft md:block">{VEILLE.method}</p>
          <EntryList collection="veille" entries={withMinutes} />
        </section>
      </section>

      <ContactSection page="veille" />
    </>
  );
}
