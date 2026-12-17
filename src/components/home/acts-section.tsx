import { ChevronDown } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { ACTS, PRIOR_STUDIES } from "@/lib/profile";
import { cn } from "@/lib/utils";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"] as const;

// Le parcours commence par la formation la plus récente sur téléphone. Chaque étape
// garde son propre état d'ouverture pour pouvoir en comparer plusieurs.
function Timeline() {
  return (
    <ol className="px-gutter pb-8 roomy:hidden">
      {ACTS.toReversed().map((act) => (
        <li
          key={act.place}
          className="relative pl-7 not-last:before:absolute not-last:before:top-6 not-last:before:left-1.5 not-last:before:h-full not-last:before:w-px not-last:before:bg-border"
        >
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center gap-3 rounded-sm py-4 active:opacity-70 [&::-webkit-details-marker]:hidden">
              <span
                aria-hidden
                className={cn(
                  "absolute top-6 left-1.5 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-background",
                  act.current ? "bg-primary ring-primary/20" : "border border-muted-foreground bg-background",
                )}
              />
              <span className="flex-1">
                <span className={cn("type-label block", act.current ? "text-primary" : "text-muted-foreground")}>
                  {act.period}
                </span>
                <span className="mt-1 block text-subtitle leading-tight font-bold">{act.place}</span>
                <span className="mt-0.5 block text-meta leading-snug text-soft">{act.role}</span>
              </span>
              <ChevronDown
                aria-hidden
                className="size-5 shrink-0 text-muted-foreground group-open:rotate-180 group-open:text-primary motion-safe:transition-transform motion-safe:duration-200"
              />
            </summary>
            <div className="space-y-3 pb-5 text-body text-soft">
              <p>{act.text}</p>
              <p className="text-meta text-muted-foreground">
                {act.note} · {act.keywords.join(" · ")}
              </p>
              {act.current && (
                <ul className="space-y-1 text-meta">
                  <li>{PRIOR_STUDIES.bts}</li>
                  <li>{PRIOR_STUDIES.bac}</li>
                </ul>
              )}
            </div>
          </details>
        </li>
      ))}
    </ol>
  );
}

export function ActsSection() {
  return (
    <section
      aria-labelledby="acts-title"
      className="relative border-t border-border acts-row:h-screen acts-row:overflow-hidden"
      data-acts
    >
      <h2 id="acts-title" className="type-poster px-gutter pt-10 pb-3 text-display-lg roomy:sr-only">
        Mon parcours
      </h2>
      <Timeline />
      <div
        className="flex flex-col compact:hidden acts-row:h-full acts-row:w-max acts-row:flex-row acts-row:will-change-transform"
        data-acts-track
      >
        {ACTS.map((act, index) => (
          <article
            key={act.place}
            className="relative grid grid-cols-[0.85fr_1.15fr] items-end gap-[4vw] border-b border-border px-gutter py-[12vh] acts-row:h-full acts-row:flex-[0_0_100vw] acts-row:border-b-0 acts-row:pt-[15vh]"
            data-act
          >
            <div
              aria-hidden
              className={cn(
                "type-poster text-display-numeral acts-row:text-display-numeral-wide",
                act.current ? "text-primary" : "type-outline-accent",
              )}
              data-act-num
            >
              {String(index + 1).padStart(2, "0")}
            </div>
            <div>
              <p className="type-label mb-[2vh] flex flex-wrap gap-x-[1.4em] text-primary" data-act-item>
                Acte {ROMAN[index]} · {act.period}{" "}
                <span className="text-muted-foreground">{act.note}</span>
              </p>
              <h3 className="type-poster pt-[0.14em] text-display-md" data-act-item>
                {act.place}
              </h3>
              <p className="mt-[2.2vh] text-subtitle" data-act-item>
                {act.role}
              </p>
              <p className="mt-[2.2vh] max-w-[40vw] text-body text-soft" data-act-item>
                {act.text}
              </p>
              <ul className="mt-[3vh] flex flex-wrap gap-2" data-act-item>
                {act.keywords.map((keyword) => (
                  <li key={keyword}>
                    <Badge variant="outline">{keyword}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div
        aria-hidden
        className="type-label absolute inset-x-gutter bottom-[3.6vh] hidden items-center gap-[1.4vw] text-muted-foreground acts-row:flex"
      >
        <span data-acts-count>Acte 1 / {ACTS.length}</span>
        <div className="relative h-px flex-1 bg-border">
          <i className="absolute inset-x-0 -inset-y-px origin-left bg-primary" data-acts-progress />
        </div>
        <span>Mon parcours, dans l&apos;ordre</span>
      </div>
    </section>
  );
}
