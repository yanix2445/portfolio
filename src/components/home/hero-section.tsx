import { ArrowUpRight, CalendarDays, FileText, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { BookCallLink } from "@/components/contact/book-call-link";
import { Button } from "@/components/ui/button";
import { OPENING } from "@/lib/profile";
import { CV_PATH, OWNER, PORTRAIT } from "@/lib/site";
import { cn } from "@/lib/utils";

function Synopsis({ className }: { className: string }) {
  return (
    <p className={className}>
      {OPENING.synopsis} <em className="text-primary not-italic">{OPENING.synopsisAccent}</em>
    </p>
  );
}

// Premier écran : le portrait plein cadre, le nom en lettres d'affiche, ce que cherche Yanis
// et les appels à l'action.
// Le synopsis est rendu deux fois : la copie lue suit le hero dans le flux,
// la copie décorative est posée dans le hero par l'animation (grand écran).
export function HeroSection() {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative -mt-header px-gutter pb-5 compact:pt-8 roomy:h-svh roomy:min-h-136 roomy:overflow-hidden roomy:px-0 roomy:pb-0 md:[--hero-band:calc(2.6vw+1.1vw+3rem+2.4vh+var(--spacing-control-xl))] lg:[--hero-band:calc(2.6vw+1.1vw+var(--spacing-control-xl))]"
        data-hero
      >
        {/* Le cadre coupe le zoom d'entrée de la photo : il ne doit pas élargir la page. */}
        <div
          className="relative -mx-gutter h-[clamp(min(88vw,32rem),calc(100svh-17rem),min(134vw,42rem))] overflow-hidden roomy:absolute roomy:inset-0 roomy:mx-0 roomy:h-auto"
          data-hero-plate
        >
          <Image
            src={PORTRAIT.src}
            alt={`Portrait de ${OWNER.fullName}`}
            width={PORTRAIT.width}
            height={PORTRAIT.height}
            preload
            sizes="(34rem <= width < 64rem) and (height < 35rem) 49vw, (min-width: 48rem) 66vw, 100vw"
            className="absolute top-0 right-0 h-full w-full max-w-none origin-[60%_30%] object-cover object-[50%_var(--portrait-y)] roomy:w-[66%]"
            data-hero-photo
          />
          {/* Voiles : le bas se fond dans la page, et sur grand écran la gauche porte le nom. */}
          <div className="absolute inset-0" data-hero-shade>
            <div className="absolute inset-0 bg-linear-to-t/srgb from-background from-2% to-transparent to-50% roomy:to-34%" />
            <div className="absolute inset-0 bg-linear-to-b/srgb from-background to-transparent to-20% roomy:hidden" />
            <div className="absolute inset-0 bg-linear-to-r/srgb from-background from-33% via-background/60 via-50% to-transparent to-72% compact:hidden" />
          </div>
        </div>

        <div
          className="relative -mt-[min(27vw,8rem)] origin-bottom-left compact:@container roomy:absolute roomy:bottom-[calc(var(--hero-band)+2.4vh)] roomy:left-[3.1vw] roomy:mt-0"
          data-hero-title
        >
          <p className="type-label mb-4 flex items-center gap-3 font-medium roomy:hidden">
            <span aria-hidden className="ml-1 size-2 rounded-full bg-primary ring-4 ring-primary/20" />
            Alternance · {OPENING.start}
          </p>
          <h1
            id="hero-title"
            aria-label={OWNER.fullName}
            className="type-poster text-display-name compact:flex compact:gap-[0.17em]"
          >
            {[OWNER.firstName, OWNER.lastName].map((word, index) => (
              <span
                key={word}
                aria-hidden
                className={cn("block overflow-hidden pt-[0.04em] pb-[0.035em]", index === 0 && "roomy:type-outline")}
              >
                <span className="block" data-hero-line data-hero-fill={index === 0 ? "" : undefined}>
                  {word}
                </span>
              </span>
            ))}
          </h1>
        </div>

        <div className="relative mt-3 max-lg:landscape:mt-1.5 roomy:hidden">
          <p className="text-subtitle font-semibold">{OPENING.role}</p>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-meta text-soft">
            <span className="inline-flex items-center gap-1">
              <MapPin aria-hidden className="size-4" />
              {OPENING.city}
            </span>
            <span>· 2 ans</span>
            <span className="border-l border-border pl-2">{OPENING.rhythm}</span>
          </p>
        </div>

        <p
          className="absolute top-[14vh] left-gutter hidden max-w-[min(40vw,34ch)] items-baseline gap-[0.7em] text-lead text-pretty roomy:flex"
          data-hero-kicker
        >
          <i
            aria-hidden
            className="size-[0.55em] shrink-0 -translate-y-[0.05em] rounded-full bg-primary ring-[0.3em] ring-primary/20"
          />
          {OPENING.statement}
        </p>

        <div
          aria-hidden
          className="absolute top-[23vh] left-gutter hidden w-[46vw]"
          data-hero-synopsis
        >
          <Synopsis className="text-synopsis-pinned" />
        </div>

        <div
          aria-hidden
          className="type-label absolute top-1/2 right-gutter flex items-center gap-[1.2em] text-muted-foreground [writing-mode:vertical-rl] after:h-[7vh] after:w-px after:bg-linear-to-b/srgb after:from-foreground after:to-transparent compact:hidden motion-safe:after:animate-cue"
          data-hero-cue
        >
          Défiler
        </div>

        {/* Bandeau du bas : les faits utiles au recruteur, puis les appels à l'action. Sa hauteur
            (`--hero-band`) place le nom juste au-dessus ; sur téléphone, les appels passent en premier. */}
        <div
          className="mt-5 flex flex-col gap-4 roomy:absolute roomy:inset-x-gutter roomy:bottom-[2.6vw] roomy:mt-0 roomy:max-lg:gap-[2.4vh] lg:flex-row lg:gap-0"
          data-hero-band
        >
          <dl className="type-label grid border-t border-border roomy:grid-cols-3 lg:flex-1">
            {OPENING.slate.map(({ label, value }) => (
              <div
                key={label}
                className={cn(
                  "max-[23rem]:flex-col compact:mt-3 compact:flex compact:flex-wrap compact:items-baseline compact:justify-between compact:gap-x-2 roomy:pt-[1.1vw] roomy:pr-[1.4vw] roomy:not-first:border-l roomy:not-first:pl-[1.4vw]",
                  // Sur téléphone, le rythme figure déjà juste sous le métier.
                  value === OPENING.rhythm && "compact:hidden",
                )}
                data-hero-slate
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="font-sans text-meta tracking-normal normal-case roomy:mt-[0.5em]">{value}</dd>
              </div>
            ))}
          </dl>
          <div
            className="flex flex-wrap gap-2 compact:order-first roomy:gap-[0.8vw] lg:border-t lg:border-l lg:border-border lg:pt-[1.1vw] lg:pl-[1.4vw]"
            data-hero-slate
          >
            {/* Le formulaire s'ouvre avec le motif « Alternance » déjà choisi. */}
            <Button asChild size="xl" className="compact:flex-1 compact:gap-2 compact:px-2">
              <Link href="/contact?motif=alternance">
                Proposer une alternance
                <ArrowUpRight aria-hidden className="size-5 max-[22rem]:hidden max-[40rem]:landscape:hidden roomy:hidden" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="compact:gap-2 compact:px-4 max-[22rem]:px-3">
              <a href={CV_PATH} target="_blank" rel="noopener">
                <FileText aria-hidden className="roomy:hidden" />
                CV
              </a>
            </Button>
            <Button asChild variant="ghost" size="xl" className="w-full gap-2 text-soft roomy:hidden">
              <BookCallLink>
                <CalendarDays aria-hidden />
                Réserver un appel · 15 min
              </BookCallLink>
            </Button>
          </div>
        </div>
      </section>

      {/* Sur téléphone, le parcours suit directement les informations du premier écran. */}
      <div className="compact:hidden" data-hero-synopsis-flow>
        <div className="border-t border-border px-gutter py-9 roomy:py-[12vh]">
          <Synopsis className="text-synopsis roomy:max-w-[60vw]" />
        </div>
      </div>
    </>
  );
}
