import { CalendarDays, FileText, Mail } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { BookCallLink } from "@/components/contact/book-call-link";
import { ContactForm } from "@/components/contact/contact-form";
import { Button } from "@/components/ui/button";
import { contactSiteKey } from "@/lib/contact";
import { OPENING } from "@/lib/profile";
import { BOOKING, CONTACT, CV_PATH, OWNER, PORTRAIT, SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Proposer une alternance",
  description: `Proposer une alternance de technicien systèmes et réseaux à ${SITE_NAME} (BTS SIO SISR, Île-de-France, septembre 2027) : formulaire, appel de 15 min ou e-mail.`,
  alternates: { canonical: "/contact" },
};

const CHANNEL_LINK =
  "text-foreground underline decoration-border underline-offset-4 transition-colors duration-200 hover:decoration-primary";
const CHANNELS = [
  { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: "LinkedIn", href: CONTACT.linkedin, rel: "noopener noreferrer me" },
  { label: "GitHub", href: CONTACT.github, rel: "noopener noreferrer me" },
] as const;

const SHORTCUT =
  "inline-flex min-h-11 min-w-11 items-center gap-1.5 active:text-primary motion-safe:transition-transform motion-safe:active:scale-[0.97]";

function MobileShortcuts() {
  return (
    <p className="flex flex-wrap items-center justify-between gap-x-2 text-meta md:hidden" data-contact-shortcuts>
      <BookCallLink className={SHORTCUT}>
        <CalendarDays aria-hidden className="size-4" />
        {BOOKING.label}
      </BookCallLink>
      <a href={`mailto:${CONTACT.email}`} className={SHORTCUT}>
        <Mail aria-hidden className="size-4" />
        E-mail
      </a>
      <a href={CV_PATH} target="_blank" rel="noopener" className={SHORTCUT}>
        <FileText aria-hidden className="size-4" />
        CV
      </a>
    </p>
  );
}

// Sans service d'envoi, l'adresse ouvre directement la messagerie du visiteur.
// LinkedIn et GitHub restent accessibles juste en dessous, dans le pied de page.
function MobileDirectContact() {
  return (
    <div className="mx-auto w-full max-w-md text-center md:hidden">
      <div className="mx-auto aspect-square w-[min(100%,36svh,22rem)]">
        <Image
          {...PORTRAIT}
          alt=""
          sizes="(max-width: 48rem) 22rem, 0px"
          className="size-full object-cover object-top [mask-image:radial-gradient(ellipse_closest-side,black_55%,transparent)]"
        />
      </div>
      <p className="type-poster relative -mt-[0.7em] text-display-xl">
        {OWNER.fullName}<span className="text-primary">.</span>
      </p>
      <p className="mt-4 text-lead font-medium">{OPENING.role}</p>
      <p className="mt-1 text-meta text-soft">Alternance · 2 ans dès {OPENING.start}</p>
      <div className="mt-[4svh] flex flex-wrap gap-2.5">
        <Button asChild size="xl" className="basis-full">
          <a href={`mailto:${CONTACT.email}`}>
            <Mail aria-hidden className="size-5" />
            {CONTACT.email}
          </a>
        </Button>
        <Button asChild size="xl" variant="outline" className="grow px-2">
          <BookCallLink>
            <CalendarDays aria-hidden className="size-5 max-[22rem]:hidden" />
            {BOOKING.label} · 15 min
          </BookCallLink>
        </Button>
        <Button asChild size="xl" variant="outline" className="px-5 max-[22rem]:px-3">
          <a href={CV_PATH} target="_blank" rel="noopener">
            CV
          </a>
        </Button>
      </div>
    </div>
  );
}

// En développement, la saisie et la validation restent disponibles sans clés.
export default function ContactPage() {
  const siteKey = contactSiteKey(process.env);
  const showForm = Boolean(siteKey) || process.env.NODE_ENV === "development";

  return (
    <section
      aria-labelledby="contact-title"
      className={cn(
        "flex flex-col px-gutter max-md:mx-auto max-md:w-full max-md:max-w-xl",
        showForm
          ? "flex-1 justify-center gap-[2.5svh] py-2 md:gap-[4svh] md:py-[3svh]"
          : "max-md:flex-1 max-md:justify-center max-md:py-3 md:gap-8 md:pt-[12vh] md:pb-[14vh]",
      )}
    >
      <header className={showForm ? undefined : "max-md:sr-only"}>
        <h1 id="contact-title" className={showForm ? "sr-only" : "type-poster pt-[0.1em] text-display-xl"}>
          Contact
        </h1>
        {showForm && (
          <div className="flex items-center gap-3 md:hidden">
            <Image {...PORTRAIT} alt="" sizes="64px" className="size-14 rounded-full object-cover object-top" />
            <div>
              <p className="type-poster text-display-sm">
                {OWNER.fullName}<span className="text-primary">.</span>
              </p>
              <p className="text-meta text-soft">Réponse sous 48 à 72 h</p>
            </div>
          </div>
        )}
        <p className={cn("max-w-[64ch] text-body-sm text-muted-foreground max-md:sr-only", !showForm && "md:mt-[3vh]")}>
          Je cherche une alternance de 2 ans comme technicien systèmes et réseaux, dès septembre
          2027 : 3 jours en entreprise, 2 jours à l&apos;école. Écrivez-moi, ou réservez un appel de
          15 minutes.
        </p>
      </header>

      <div className={cn("flex flex-col", showForm ? "gap-1 md:gap-[4svh]" : "md:mt-[3vh]")}>
        {showForm ? (
          <>
            <ContactForm siteKey={siteKey} />
            <noscript>
              <p className="mt-6 text-body-sm text-soft">
                Le formulaire a besoin de JavaScript. Vous pouvez aussi m&apos;écrire directement à{" "}
                {CONTACT.email}.
              </p>
            </noscript>
            <MobileShortcuts />
          </>
        ) : (
          <MobileDirectContact />
        )}

        <p
          className="hidden border-t border-border pt-[2svh] text-body-sm text-soft md:flex md:flex-wrap md:items-baseline md:gap-x-[0.8em] md:gap-y-1"
          data-contact-channels
        >
          <span>Ou bien :</span>
          <span className="whitespace-nowrap after:ml-[0.8em] after:text-muted-foreground after:content-['·']">
            <BookCallLink className={CHANNEL_LINK}>Réserver un appel de 15 min</BookCallLink>
          </span>
          {CHANNELS.map((channel) => (
            <span
              key={channel.href}
              className="whitespace-nowrap not-last:after:ml-[0.8em] not-last:after:text-muted-foreground not-last:after:content-['·']"
            >
              <a
                href={channel.href}
                className={CHANNEL_LINK}
                {...("rel" in channel ? { target: "_blank", rel: channel.rel } : {})}
              >
                {channel.label}
              </a>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
