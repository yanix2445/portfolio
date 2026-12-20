import { Mail } from "lucide-react";
import Link from "next/link";

import { CONTACT, OWNER } from "@/lib/site";

const LINK =
  "inline-flex items-center justify-center rounded-sm transition-colors duration-200 hover:text-foreground max-md:min-h-11 max-md:min-w-11 max-md:active:text-primary";

export function SiteFooter() {
  return (
    <footer className="border-t border-border text-muted-foreground max-md:text-caption md:type-label">
      <div className="flex items-center justify-between gap-2 px-gutter py-1 md:py-7">
        <p>© {OWNER.fullName}</p>
        <ul className="flex items-center gap-4 max-[35rem]:-mr-3 max-[35rem]:gap-0 max-md:text-soft md:gap-6">
          <li>
            <Link href="/mentions-legales" className={`${LINK} max-[35rem]:mr-1`}>
              <span>Mentions<span className="max-[23rem]:sr-only"> légales</span></span>
            </Link>
          </li>
          <li>
            <a href={`mailto:${CONTACT.email}`} className={LINK}>
              <Mail aria-hidden className="size-[1.125rem] min-[35rem]:hidden" />
              <span className="max-[35rem]:sr-only">{CONTACT.email}</span>
            </a>
          </li>
          <li>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer me" className={LINK}>
              <svg aria-hidden className="size-[1.125rem] fill-current min-[35rem]:hidden" viewBox="0 0 24 24">
                <path d="M12 .3a12 12 0 0 0-3.8 23.39c.6.1.82-.26.82-.58v-2.23c-3.34.72-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18a4.63 4.63 0 0 1 1.24 3.22c0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.23v3.29c0 .32.22.69.83.58A12 12 0 0 0 12 .3Z" />
              </svg>
              <span className="max-[35rem]:sr-only">GitHub</span>
            </a>
          </li>
          <li>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer me" className={LINK}>
              <svg aria-hidden className="size-4 fill-current min-[35rem]:hidden" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Zm3.4 3.1a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM3.6 9v11.4h3.6V9H3.6Zm5.8 0v11.4H13v-5.7c0-1.5.3-2.9 2.1-2.9 1.8 0 1.9 1.7 1.9 3v5.6h3.6v-6.3c0-3.1-.7-5.4-4.2-5.4-1.7 0-2.9.9-3.5 1.9V9H9.4Z" />
              </svg>
              <span className="max-[35rem]:sr-only">LinkedIn</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
