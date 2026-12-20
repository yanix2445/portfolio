import { EntryPage } from "@/components/content/entry-page";
import { entryMetadata, entryStaticParams } from "@/components/content/entry-route";

// Un slug absent de generateStaticParams est rendu en entier avant la réponse :
// notFound() renvoie alors un vrai statut 404 au lieu d'un shell en 200.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return entryStaticParams("veille");
}

export async function generateMetadata({ params }: PageProps<"/veille/[slug]">) {
  const { slug } = await params;
  return entryMetadata("veille", slug);
}

// Une limite Suspense autour de la fiche laisse son HTML masqué sans JavaScript.
// On rend donc l'article directement dans le contenu principal.
export default function VeilleArticlePage({ params }: PageProps<"/veille/[slug]">) {
  return <EntryPage params={params} />;
}
