import Image from "next/image";

import { CERTIFICATIONS, type Certification } from "@/lib/profile";
import { cn } from "@/lib/utils";

import { Laurel } from "./laurel";

const BODY = "relative grid w-[52%] justify-items-center";

// Le logo désigne l'organisme, le badge identifie la formation.
const LOGOS = new Map([
  ["Cisco", {
    src: "/images/certifs/cisco.svg",
    width: 40,
    height: 40,
    className: "-my-2 size-10 brightness-0 invert compact:-my-1 compact:origin-left compact:scale-125 @2xs:-my-1 @2xs:scale-150",
  }],
  ["Google", {
    src: "/images/certifs/google.png",
    width: 800,
    height: 271,
    className: "h-auto w-16 compact:my-1 roomy:w-[55%]",
  }],
  ["EBIOS", {
    src: "/images/certifs/club-ebios.png",
    width: 228,
    height: 37,
    className: "h-auto w-28 grayscale invert brightness-[1.65] compact:my-1 roomy:w-[95%]",
  }],
  ["Anthropic", {
    src: "/images/certifs/anthropic.png",
    width: 800,
    height: 90,
    className: "h-auto w-28 compact:my-2 roomy:w-48",
  }],
]);

function Issuer({ name }: { name: string }) {
  const logo = LOGOS.get(name);
  return logo ? (
    <Image {...logo} alt={name === "EBIOS" ? "Club EBIOS" : name} unoptimized />
  ) : (
    <span className="roomy:font-display roomy:text-wreath roomy:uppercase">{name}</span>
  );
}

// Les titres sans badge restent regroupés sous leur organisme même sur grand écran.
function AwardsByIssuer() {
  const groups = Map.groupBy(CERTIFICATIONS, (certificate) => certificate.issuer);

  return (
    <dl className="compact:divide-y compact:divide-border">
      {Array.from(groups, ([issuer, certificates]) => (
        <div
          key={issuer}
          className={cn(
            "relative compact:py-3.5 compact:pl-16",
            certificates.every(({ badge }) => badge)
              ? "roomy:hidden"
              : "roomy:mt-[6vh] roomy:flex roomy:flex-wrap roomy:justify-center roomy:text-center",
          )}
        >
          <dt className="mb-1 text-lead font-semibold roomy:mb-6 roomy:flex roomy:w-full roomy:items-center roomy:justify-center roomy:gap-4">
            {issuer === "Anthropic" && (
              <Image
                src="/images/certifs/anthropic-foundations.png"
                alt="Claude Certified Associate – Foundations"
                width={96}
                height={96}
                className="size-12 compact:absolute compact:top-3.5 compact:left-0 roomy:size-16"
              />
            )}
            <span className="absolute top-3.5 left-0 grid w-12 justify-items-center roomy:hidden">
              {certificates.map(({ badge, title }) =>
                badge ? (
                  <Image
                    key={title}
                    src={badge}
                    alt=""
                    width={96}
                    height={96}
                    className="size-9 object-contain only:size-12"
                  />
                ) : null,
              )}
            </span>
            <Issuer name={issuer} />
          </dt>
          {certificates.map(({ title, verifyUrl, badge }) => (
            <dd
              key={title}
              className={cn(
                "text-meta leading-snug text-soft compact:mt-1",
                badge ? "roomy:hidden" : "roomy:px-[2vw] roomy:not-last:border-r roomy:border-border",
              )}
            >
              {verifyUrl ? (
                <a href={verifyUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {title}
                </a>
              ) : (
                title
              )}
            </dd>
          ))}
        </div>
      ))}
    </dl>
  );
}

function Award({ certification }: { certification: Certification }) {
  const { issuer, title, badge, verifyUrl } = certification;
  if (!badge) return null;

  const body = (
    <>
      <Image
        src={badge}
        alt=""
        width={96}
        height={96}
        className="aspect-square w-[30%] object-contain @2xs:mb-[1vh] @2xs:w-1/2"
      />
      <Issuer name={issuer} />
      <span className="mt-[1.1vh] text-caption text-soft">{title}</span>
    </>
  );

  return (
    <li
      className="@container relative grid aspect-[1.08] shrink-0 grow-0 place-items-center text-center basis-[calc((100%-3vw)/4)]"
      data-reveal="laurel"
    >
      <Laurel className="absolute inset-0 size-full text-foreground opacity-90" />
      {verifyUrl ? (
        <a href={verifyUrl} target="_blank" rel="noopener noreferrer" className={BODY} data-laurel-body>
          {body}
        </a>
      ) : (
        <div className={BODY} data-laurel-body>
          {body}
        </div>
      )}
    </li>
  );
}

export function AwardsSection() {
  return (
    <section
      aria-labelledby="awards-title"
      className="px-gutter pt-10 pb-8 compact:border-t roomy:pt-[4vh] roomy:pb-[16vh]"
      data-reveal-group
    >
      <h2 id="awards-title" className="mb-4 compact:type-poster compact:text-display-lg roomy:type-label roomy:mb-[5vh] roomy:text-center roomy:text-primary">
        Certifications
      </h2>
      <ul className="hidden flex-wrap justify-center gap-x-[1vw] gap-y-[2vh] roomy:flex">
        {CERTIFICATIONS.map((certification) => (
          <Award key={`${certification.issuer}-${certification.title}`} certification={certification} />
        ))}
      </ul>
      <AwardsByIssuer />
    </section>
  );
}
