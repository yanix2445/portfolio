import Link from "next/link";

import { CONTACT, OWNER } from "@/lib/site";

const EXTERNAL_LINKS = [
  { href: CONTACT.github, label: "GitHub" },
  { href: CONTACT.linkedin, label: "LinkedIn" },
] as const;

const LINK = "rounded-sm max-md:inline-flex max-md:min-h-11 max-md:items-center max-md:active:text-primary transition-colors duration-200 hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="border-t border-border text-muted-foreground max-md:text-caption md:type-label">
      <div className="flex flex-wrap items-center justify-between gap-x-8 px-gutter py-2 md:gap-y-4 md:py-7">
        <p>© {OWNER.fullName}</p>
        <ul className="flex flex-wrap items-center gap-x-5 max-md:w-full max-md:text-soft md:gap-x-6 md:gap-y-3">
          {/* Sur téléphone, l'adresse a sa ligne : les liens courts restent groupés dessous. */}
          <li className="max-md:w-full">
            <a href={`mailto:${CONTACT.email}`} className={LINK}>
              {CONTACT.email}
            </a>
          </li>
          <li>
            <Link href="/mentions-legales" className={LINK}>
              Mentions légales
            </Link>
          </li>
          {EXTERNAL_LINKS.map(({ href, label }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer me" className={LINK}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
