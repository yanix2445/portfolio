"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { BookCallLink } from "@/components/contact/book-call-link";
import { Button } from "@/components/ui/button";
import { CV_PATH, OWNER } from "@/lib/site";

const NAV_LINKS = [
  { href: "/projets", label: "Projets" },
  { href: "/veille", label: "Veille" },
  { href: "/contact", label: "Contact" },
] as const;

const HIT_AREA = "-my-3 py-3 compact:min-h-11 compact:min-w-11 compact:text-center compact:active:text-primary";

// Après défilement, le fond isole les liens du contenu qui passe dessous.
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      data-catalog={pathname === "/projets" || undefined}
      className="site-header fixed inset-x-0 top-0 z-50 h-header roomy:border-b roomy:border-transparent compact:text-meta transition-[background-color,border-color] duration-300 ease-poster roomy:font-mono roomy:text-nav roomy:uppercase roomy:data-[scrolled=true]:border-border roomy:data-[scrolled=true]:bg-background"
    >
      <div className="flex h-full items-center justify-between gap-3 px-gutter">
        <Link
          href="/"
          aria-label={OWNER.fullName}
          aria-current={pathname === "/" ? "page" : undefined}
          className={`${HIT_AREA} compact:flex compact:items-center rounded-sm whitespace-nowrap transition-colors duration-200 hover:text-primary`}
        >
          <span className="type-poster text-display-sm roomy:hidden" aria-hidden>
            YH<span className="text-primary">.</span>
          </span>
          <span className="compact:hidden">{OWNER.fullName}</span>
        </Link>
        <nav aria-label="Navigation principale">
          <ul className="flex items-center gap-[5vw] roomy:gap-[2.2vw]">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={
                    pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined
                  }
                  className={`${HIT_AREA} block rounded-sm roomy:text-foreground/75 underline-offset-[0.6em] transition-colors duration-200 hover:text-foreground aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:decoration-1`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="compact:hidden roomy:ml-[0.6vw]">
              <Button asChild variant="outline" size="label">
                <a href={CV_PATH} target="_blank" rel="noopener">
                  CV
                </a>
              </Button>
            </li>
            <li className="compact:hidden">
              <Button asChild variant="outline" size="label">
                <BookCallLink />
              </Button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
