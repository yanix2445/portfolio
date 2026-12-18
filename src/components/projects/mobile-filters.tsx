import { BriefcaseBusiness, Check, GraduationCap, House, SlidersHorizontal, X, type LucideIcon } from "lucide-react";
import { Dialog } from "radix-ui";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  CONTEXT_LABEL,
  DOMAIN_LABEL,
  type Project,
  type ProjectContext,
  type ProjectDomain,
} from "@/lib/projects";
import { cn } from "@/lib/utils";

import { ALL, matches, NO_FILTER, type Filters } from "./filters";
import { DOMAIN_ICONS } from "./project-artwork";
import { useMobileDialog } from "./use-mobile-dialog";

const CONTEXT_ICONS = { entreprise: BriefcaseBusiness, formation: GraduationCap, personnel: House };

type Props = {
  projects: readonly Project[];
  contexts: ProjectContext[];
  domains: ProjectDomain[];
  filters: Filters;
  onApply: (next: Filters) => void;
};

function Choices<Value extends string>({
  title, values, labels, icons, current, onSelect,
}: {
  title: string;
  values: Value[];
  labels: Record<Value, string>;
  icons: Record<Value, LucideIcon>;
  current: Value | typeof ALL;
  onSelect: (value: Value | typeof ALL) => void;
}) {
  if (values.length < 2) return null;
  return (
    <fieldset>
      <legend className="type-label mb-2 text-soft">{title}</legend>
      <div className="divide-y divide-border rounded-xl bg-secondary px-4">
        {values.map((value) => {
          const Icon: LucideIcon = icons[value];
          const checked = value === current;
          return (
            <button
              type="button"
              key={value}
              aria-pressed={checked}
              onClick={() => onSelect(checked ? ALL : value)}
              className="flex min-h-12 w-full items-center gap-3 text-left text-body font-medium active:opacity-70"
            >
              <Icon aria-hidden strokeWidth={1.75} className={cn("size-5", checked ? "text-primary" : "text-soft")} />
              {labels[value]}
              <span className={cn(
                "ml-auto grid size-5 place-items-center rounded-full border border-muted-foreground",
                checked && "border-primary bg-primary text-primary-foreground",
              )}>
                {checked && <Check aria-hidden className="size-3.5" strokeWidth={3} />}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function MobileFilters({ projects, contexts, domains, filters, onApply }: Props) {
  const [open, setOpen] = useMobileDialog();
  const [draft, setDraft] = useState(filters);
  const count = projects.filter((project) => matches(project, draft)).length;
  const active = Number(filters.domain !== ALL) + Number(filters.context !== ALL);

  return (
    <Dialog.Root open={open} onOpenChange={(next) => {
      if (next) setDraft(filters);
      setOpen(next);
    }}>
      <Dialog.Trigger asChild>
        <Button
          variant="secondary"
          className={cn(
            "min-h-11 gap-2 rounded-full border-foreground/10 px-4 text-meta font-semibold transition-[scale,opacity] duration-100 active:opacity-70 motion-safe:active:scale-[0.97] max-[23rem]:px-3 md:hidden [@media(scripting:none)]:hidden",
            active > 0 && "border-primary/40 bg-primary/10",
          )}
        >
          <SlidersHorizontal aria-hidden className="size-4" />
          Filtres{active > 0 && <span className="text-primary">{active}</span>}
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/70 duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out fade-in fade-out" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-60 flex max-h-[92dvh] flex-col rounded-t-3xl border-t border-border bg-card px-gutter pb-[max(1.25rem,env(safe-area-inset-bottom))] outline-none data-[state=open]:animate-in data-[state=closed]:animate-out motion-safe:slide-in-from-bottom-full motion-safe:slide-out-to-bottom-full motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:fade-in motion-reduce:fade-out motion-reduce:duration-150"
        >
          <div className="flex items-center justify-between gap-2 py-4">
            <Dialog.Title className="type-poster pt-[0.1em] text-display-sm">Filtres</Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="secondary" size="icon-lg" className="size-11 rounded-full" aria-label="Fermer">
                <X aria-hidden className="size-5" />
              </Button>
            </Dialog.Close>
          </div>
          <div className="-mx-gutter space-y-5 overflow-y-auto overscroll-contain px-gutter pb-2">
            <Choices
              title="Domaine"
              values={domains}
              labels={DOMAIN_LABEL}
              icons={DOMAIN_ICONS}
              current={draft.domain}
              onSelect={(domain) => setDraft({ ...draft, domain })}
            />
            <Choices
              title="Cadre"
              values={contexts}
              labels={CONTEXT_LABEL}
              icons={CONTEXT_ICONS}
              current={draft.context}
              onSelect={(context) => setDraft({ ...draft, context })}
            />
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <Button
              variant="ghost"
              disabled={draft.context === ALL && draft.domain === ALL}
              onClick={() => setDraft(NO_FILTER)}
              className="min-h-11 grow px-1 text-meta"
            >
              Réinitialiser
            </Button>
            <Button
              size="xl"
              className="grow px-4"
              disabled={!count}
              onClick={() => {
                onApply(draft);
                setOpen(false);
              }}
            >
              <span aria-live="polite">
                {count ? `Voir ${count} projet${count > 1 ? "s" : ""}` : "Aucun résultat"}
              </span>
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
