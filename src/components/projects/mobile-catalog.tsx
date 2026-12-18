import { ArrowUpRight, Star, X } from "lucide-react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { CONTEXT_LABEL, DOMAIN_LABEL, STATUS_LABEL, pickFeatured, type Project } from "@/lib/projects";
import { fitTitle } from "@/lib/title-fit";
import { frenchSpacing } from "@/lib/typography";
import { cn } from "@/lib/utils";

import { DomainArtwork } from "./project-artwork";
import { useMobileDialog } from "./use-mobile-dialog";

const PRESS =
  "transition-[scale,opacity] duration-100 ease-poster active:opacity-80 motion-safe:active:scale-[0.98] focus-visible:transition-none";

function posterInk({ domain }: Project) {
  const dark = domain === "code" || domain === "reseau" || domain === "autre";
  return dark ? "bg-secondary text-foreground" : "bg-foreground text-background";
}

function ProjectPreview({ project, spotlight, className, children }: {
  project: Project;
  spotlight?: boolean;
  className: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useMobileDialog();
  const { domain, status } = project;
  const href = `/projets/${project.slug}`;
  const title = frenchSpacing(project.poster);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        {/* Sans JavaScript, l'affiche reste un lien direct vers la fiche. */}
        <Link
          href={href}
          prefetch={false}
          onNavigate={(event) => event.preventDefault()}
          data-mobile-project
          data-domain={spotlight ? undefined : domain}
          className={className}
        >
          {children}
        </Link>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/70 duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out fade-in fade-out" />
        <Dialog.Content className="fixed inset-x-0 bottom-0 z-60 max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-3xl border-t border-border bg-card p-gutter pb-[max(1.25rem,env(safe-area-inset-bottom))] data-[state=open]:animate-in data-[state=closed]:animate-out motion-safe:slide-in-from-bottom-full motion-safe:slide-out-to-bottom-full motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:fade-in motion-reduce:fade-out motion-reduce:duration-150">
          <div className="@container relative pr-12">
            <p className="type-label text-primary">Aperçu du projet</p>
            <Dialog.Title className="type-poster mt-2 text-display-sm" style={fitTitle(title, "display-sm")}>
              {title}
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="secondary" size="icon-lg" className="absolute top-0 right-0 size-11 rounded-full" aria-label="Fermer">
                <X aria-hidden className="size-5" />
              </Button>
            </Dialog.Close>
          </div>
          <div className={cn("my-4 flex h-44 justify-center rounded-xl p-4 [&>svg]:size-full", posterInk(project))}>
            <DomainArtwork domain={domain} />
          </div>
          <p>{DOMAIN_LABEL[domain]} · {CONTEXT_LABEL[project.context]} · {STATUS_LABEL[status]}</p>
          <Dialog.Description className="mt-2 text-meta text-soft">
            {frenchSpacing(project.summary)}
          </Dialog.Description>
          <Button asChild className="mt-5 w-full" size="xl">
            <Link href={href} onNavigate={() => setOpen(false)}>
              Voir le projet <ArrowUpRight aria-hidden className="size-5" />
            </Link>
          </Button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Spotlight({ project }: { project: Project }) {
  const title = frenchSpacing(project.poster);

  return (
    <ProjectPreview
      project={project}
      spotlight
      className={`block scroll-mt-24 rounded-2xl bg-primary p-5 text-primary-foreground ${PRESS}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="type-label flex items-center gap-2">
          <Star aria-hidden className="size-4 fill-current" /> À la une
        </span>
        <ArrowUpRight aria-hidden className="size-6" />
      </div>
      <div className="my-3 grid grid-cols-[55%_45%] items-center">
        <div className="@container">
          <h2 className="type-poster pt-[0.1em] text-display-title leading-[0.94]" style={fitTitle(title, "display-title")}>
            {title}
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-x-1 type-label max-[23rem]:tracking-normal">
            {DOMAIN_LABEL[project.domain]}
            <span aria-hidden>·</span>
            <span data-status={project.status}>{STATUS_LABEL[project.status]}</span>
          </div>
        </div>
        <DomainArtwork domain={project.domain} />
      </div>
      <p className="max-w-[52ch] text-meta leading-snug">{frenchSpacing(project.summary)}</p>
    </ProjectPreview>
  );
}

function ProjectPoster({ project, wide }: { project: Project; wide: boolean }) {
  const { domain, status } = project;
  const title = frenchSpacing(project.poster);
  const className = cn(
    "flex min-w-0 scroll-mt-24 flex-col rounded-2xl p-3.5 text-left max-[23rem]:p-3",
    wide && "col-span-full grid grid-cols-[1fr_30%] gap-x-3 gap-y-2",
    posterInk(project),
    PRESS,
  );
  return (
    <ProjectPreview project={project} className={className}>
      <span className="type-label flex w-full items-center justify-between max-[25rem]:tracking-normal">
        {DOMAIN_LABEL[domain]}
        <ArrowUpRight aria-hidden className="size-4 shrink-0" />
      </span>
      <span className={wide
        ? "row-span-2 mx-auto w-full max-w-28 self-center"
        : "relative mx-auto mt-2.5 mb-3 aspect-[1.35] w-full max-w-40 [&>svg]:absolute [&>svg]:size-full"}
      >
        <DomainArtwork domain={domain} />
      </span>
      <div className={cn(
        "@container mt-auto w-full",
        !wide && (title.split(" ").filter((word) => word !== "&").length > 2
          ? "[--fs-display-sm:min(2rem,19cqi)]"
          : "[--fs-display-sm:min(2rem,22cqi)]"),
      )}>
        <h2 className="type-poster block pt-[0.12em] text-balance leading-none" style={fitTitle(title, "display-sm")}>
          {title}
        </h2>
        <span className="mt-1 block text-caption font-medium" data-status={status}>
          {STATUS_LABEL[status]}
        </span>
      </div>
    </ProjectPreview>
  );
}

export function MobileCatalog({ projects, filtered }: { projects: readonly Project[]; filtered: boolean }) {
  const featured = filtered ? undefined : pickFeatured(projects, 1)[0];
  const rest = projects.filter((project) => project !== featured);

  return (
    <div className="space-y-3 md:hidden">
      {featured && <Spotlight project={featured} />}
      {rest.length > 0 && (
        <div className="grid grid-cols-2 gap-3 max-[23rem]:gap-2.5">
          {rest.map((project, index) => (
            <ProjectPoster
              key={project.slug}
              project={project}
              wide={rest.length % 2 === 1 && index === rest.length - 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
