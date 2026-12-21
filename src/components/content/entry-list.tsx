import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ActionCue, ENTRY_ACTION } from "@/components/content/action-cue";
import { formatDate, type Collection, type ContentEntry } from "@/lib/content";
import { fitTitle } from "@/lib/title-fit";
import { frenchSpacing } from "@/lib/typography";
import { cn } from "@/lib/utils";

type Entry = ContentEntry & {
  /** Temps de lecture estimé, en minutes. */
  minutes: number;
};

/** Numéro de semaine ISO 8601 d'une date `YYYY-MM-DD` (la semaine qui contient le jeudi). */
function isoWeek(date: string): number {
  const day = new Date(`${date}T00:00:00Z`);
  const thursday = new Date(day);
  thursday.setUTCDate(day.getUTCDate() + 3 - ((day.getUTCDay() + 6) % 7));
  const firstThursday = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 4));
  return 1 + Math.round((thursday.getTime() - firstThursday.getTime()) / 604_800_000);
}

// Un seul lien par article, nommé par le titre affiché à la largeur courante.
export function EntryList({ collection, entries }: { collection: Collection; entries: Entry[] }) {
  if (entries.length === 0) {
    return (
      <p className="mt-6 text-body text-muted-foreground md:mt-[4vh]">Aucune fiche pour le moment.</p>
    );
  }

  return (
    <ol className="max-md:divide-y max-md:divide-border md:mt-[5vh]">
      {entries.map(({ slug, metadata, minutes }, index) => {
        const latest = index === 0;
        const title = frenchSpacing(metadata.title);
        const shortTitle = frenchSpacing(metadata.shortTitle ?? metadata.title);
        return (
          <li key={slug} className="group/item">
            <Link
              href={`/${collection}/${slug}`}
              aria-labelledby={`entry-${slug}`}
              data-title={title}
              className="group/card grid rounded-lg focus-visible:outline-offset-[0.75rem] max-md:py-6 max-md:active:opacity-75 md:grid-cols-[11rem_2.5rem_minmax(0,1fr)] md:gap-x-[2vw]"
            >
              {/* Grand écran : la semaine, la date et la durée, alignées à droite contre le fil. */}
              <p className="type-label hidden flex-col items-end gap-1 pt-[0.55em] text-right text-muted-foreground md:flex">
                <span className={latest ? "text-primary" : "text-foreground"}>
                  Semaine {isoWeek(metadata.date)}
                </span>
                <time dateTime={metadata.date}>{formatDate(metadata.date)}</time>
                <span>{minutes} min de lecture</span>
              </p>

              {/* Le fil et son point. Le fil commence au premier point et s'arrête au dernier. */}
              <div
                aria-hidden
                className="relative hidden justify-center after:absolute after:inset-y-0 after:left-1/2 after:w-px after:-translate-x-1/2 after:bg-border group-first/item:after:top-[0.9em] group-last/item:after:bottom-auto group-last/item:after:h-[0.9em] md:flex"
              >
                <span
                  className={cn(
                    "relative z-10 mt-[0.6em] size-3 rounded-full border border-primary transition-colors duration-200 ease-poster",
                    latest ? "bg-primary" : "bg-background group-hover/card:bg-primary",
                  )}
                />
              </div>

              <div className="max-md:relative max-md:pr-10 max-md:motion-safe:transition-transform max-md:motion-safe:duration-100 max-md:motion-safe:group-active/card:scale-[0.98] md:pb-[8vh]">
                <h3
                  id={`entry-${slug}`}
                  className="@container type-poster pt-[0.14em] text-display-sm text-balance transition-colors duration-200 group-hover/card:text-primary"
                >
                  <span className="block md:hidden" style={fitTitle(shortTitle, "display-sm")}>{shortTitle}</span>
                  <span className="max-md:hidden">{title}</span>
                </h3>
                <div className="type-label mt-2.5 flex flex-wrap items-center gap-x-3 text-muted-foreground md:hidden">
                  <time dateTime={metadata.date}>{formatDate(metadata.date)}</time>
                  <span aria-hidden>·</span>
                  <span>{minutes} min<span className="sr-only"> de lecture</span></span>
                  <ArrowUpRight aria-hidden className="absolute top-1/2 right-0 size-6 -translate-y-1/2 text-primary" />
                </div>
                <div className="max-md:hidden">
                  {metadata.takeaway ? (
                    <div className="mt-[2.6vh] max-w-[60ch]">
                      <p className="type-label text-primary">Ce que j&apos;en retiens</p>
                      <p className="mt-2 text-lead">{frenchSpacing(metadata.takeaway)}</p>
                    </div>
                  ) : null}
                  <p className="mt-[2vh] max-w-[60ch] text-body-sm text-soft">
                    {frenchSpacing(metadata.summary)}
                  </p>
                  <div className="mt-[2.6vh] flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
                    <ul aria-label="Sujets" className="flex flex-wrap gap-x-[0.6em] gap-y-1.5 type-label text-muted-foreground">
                      {metadata.tags.map((tag) => (
                        <li key={tag} className="whitespace-nowrap not-last:after:ml-[0.6em] not-last:after:content-['·']">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <ActionCue>{ENTRY_ACTION[collection]}</ActionCue>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
