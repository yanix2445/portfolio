import { ArrowUpRight, CalendarDays, FileText, Mail } from "lucide-react";
import type { Metadata } from "next";

import { BookCallLink } from "@/components/contact/book-call-link";
import { ContactForm } from "@/components/contact/contact-form";
import { contactSiteKey } from "@/lib/contact";
import { BOOKING, CONTACT, CV_PATH, SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Proposer une alternance",
  description: `Proposer une alternance de technicien systèmes et réseaux à ${SITE_NAME} (BTS SIO SISR, Île-de-France, septembre 2027) : formulaire, appel de 15 min ou e-mail.`,
  alternates: { canonical: "/contact" },
};

// Les autres moyens de joindre Yanis, sur une ligne discrète sous le formulaire. Le CV est
// dans l'en-tête ; LinkedIn et GitHub sont aussi dans le pied de page.
const CHANNEL_LINK =
  "text-foreground max-md:inline-flex max-md:min-h-11 max-md:items-center max-md:gap-1.5 max-md:active:text-primary md:underline decoration-border underline-offset-4 transition-colors duration-200 hover:decoration-primary";
const CHANNELS = [
  { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: "LinkedIn", href: CONTACT.linkedin, rel: "noopener noreferrer me" },
  { label: "GitHub", href: CONTACT.github, rel: "noopener noreferrer me" },
] as const;

// Sur téléphone, à côté du formulaire : les trois accès directs. LinkedIn, GitHub et
// l'e-mail sont aussi dans le pied de page.
const SHORTCUTS = [
  { label: "Réserver un appel", href: BOOKING.url, booking: true, icon: CalendarDays },
  { label: "E-mail", icon: Mail, href: `mailto:${CONTACT.email}` },
  { label: "CV", icon: FileText, href: CV_PATH, external: true },
] as const;

// Le formulaire n'est proposé que si Turnstile et Resend sont configurés : sinon
// (prévisualisation sans clés, par exemple), la page garde ses coordonnées directes.
// La page est prérendue : seul ce choix est figé au build, aucun secret n'en sort.
export default function ContactPage() {
  const siteKey = contactSiteKey(process.env);

  return (
    // Avec le formulaire, la page tient en un écran sur ordinateur, pied de page compris :
    // titre borné par la hauteur, coordonnées resserrées, marges en hauteur d'écran.
    <section
      aria-labelledby="contact-title"
      className={cn(
        "flex flex-col gap-8 px-gutter",
        // Le contenu est centré dans la hauteur libre : pas de grand vide sous le formulaire.
        siteKey
          ? "flex-1 justify-center gap-2 py-2 md:gap-[4svh] md:py-[3svh]"
          : "pt-12 pb-20 md:pt-[12vh] md:pb-[14vh]",
      )}
    >
      {/* La phrase à compléter tient lieu de titre visuel ; le titre de la page reste pour les
          lecteurs d'écran et l'onglet du navigateur. */}
      <header>
        <h1 id="contact-title" className={cn(siteKey ? "sr-only" : "type-poster pt-[0.1em] text-display-xl")}>
          Contact
        </h1>
        <p className={cn("max-w-[64ch] text-body-sm text-muted-foreground", siteKey ? "max-md:sr-only" : "mt-[3vh]")}>
          Je cherche une alternance de 2 ans comme technicien systèmes et réseaux, dès septembre
          2027 : 3 jours en entreprise, 2 jours à l&apos;école. Écrivez-moi, ou réservez un appel de
          15 minutes.
        </p>
      </header>

      <div className={cn("flex flex-col", siteKey ? "gap-1 md:gap-[4svh]" : "gap-10 md:mt-[3vh]")}>
        {siteKey ? (
          <div>
            <ContactForm siteKey={siteKey} />
            <noscript>
              <p className="mt-6 text-body-sm text-soft">
                Le formulaire a besoin de JavaScript. Vous pouvez aussi m&apos;écrire directement à{" "}
                {CONTACT.email}.
              </p>
            </noscript>
          </div>
        ) : null}

        {siteKey ? (
          // Sur téléphone, les autres chemins en une ligne de liens, sous l'envoi.
          <p className="flex flex-wrap items-center justify-between gap-x-2 text-meta md:hidden" data-contact-shortcuts>
            {SHORTCUTS.map((shortcut) => (
              <span key={shortcut.label}>
                {"booking" in shortcut ? (
                  <BookCallLink className={CHANNEL_LINK}>
                    <shortcut.icon aria-hidden className="size-4" />
                    {shortcut.label}
                  </BookCallLink>
                ) : (
                  <a
                    href={shortcut.href}
                    className={CHANNEL_LINK}
                    {...("external" in shortcut ? { target: "_blank", rel: "noopener" } : {})}
                  >
                    <shortcut.icon aria-hidden className="size-4" />
                    {shortcut.label}
                  </a>
                )}
              </span>
            ))}
          </p>
        ) : null}

        {/* Les autres chemins, sur une ligne sous la phrase : l'appel, l'e-mail, les profils.
            Le point termine la ligne quand elle passe à la ligne, jamais il ne la commence. */}
        <p
          className={cn(
            "border-t border-border text-body-sm text-soft max-md:divide-y max-md:[&_a]:w-full max-md:[&_a]:justify-between max-md:[&_a]:py-4 md:flex md:flex-wrap md:items-baseline md:gap-x-[0.8em] md:gap-y-1 md:pt-[2svh]",
            siteKey ? "max-md:hidden" : "max-md:grid",
          )}
          data-contact-channels
        >
          <span className="max-md:hidden">Ou bien :</span>
          <span className="whitespace-nowrap max-md:after:hidden after:ml-[0.8em] after:text-muted-foreground after:content-['·']">
            <BookCallLink className={CHANNEL_LINK}>
              Réserver un appel de 15 min
              <CalendarDays aria-hidden className="size-5 text-primary md:hidden" />
            </BookCallLink>
          </span>
          {CHANNELS.map((channel) => (
            <span
              key={channel.href}
              className="whitespace-nowrap max-md:after:hidden not-last:after:ml-[0.8em] not-last:after:text-muted-foreground not-last:after:content-['·']"
            >
              <a
                href={channel.href}
                className={CHANNEL_LINK}
                {...("rel" in channel ? { target: "_blank", rel: channel.rel } : {})}
              >
                {channel.label}
                <ArrowUpRight aria-hidden className="size-5 text-primary md:hidden" />
              </a>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
