import type { Metadata } from "next";

import { getEntry, getSlugs, type Collection } from "@/lib/content";
import { BASE_OPEN_GRAPH } from "@/lib/site";

export async function entryStaticParams(collection: Collection) {
  const slugs = await getSlugs(collection);
  return slugs.map((slug) => ({ slug }));
}

export async function entryMetadata(collection: Collection, slug: string): Promise<Metadata> {
  const entry = await getEntry(collection, slug);
  if (!entry) return {};
  const { title, summary, seoTitle = title, description = summary } = entry.metadata;
  const url = `/${collection}/${slug}`;
  return {
    title: seoTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...BASE_OPEN_GRAPH,
      type: "article",
      title,
      description,
      url,
      // L'image de partage vient du `opengraph-image.tsx` de la route : une par fiche.
    },
  };
}

/** Place réservée pendant la navigation, le temps que la fiche arrive : évite le saut du pied de page. */
export function EntryPageFallback() {
  return <div aria-busy="true" className="min-h-svh" />;
}
